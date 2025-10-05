<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\Doctor;
use App\Models\Patient;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ConsultationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();
        $query = Consultation::with('patient.user', 'doctor.user', 'schedule');

        // Jika user adalah doctor, hanya tampilkan konsultasi miliknya
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($doctorId) {
                $query->where('doctor_id', $doctorId);
            }
        }

        // Jika user adalah patient, hanya tampilkan konsultasi miliknya
        if ($user->isPatient()) {
            $patientId = $user->getPatientId();
            if ($patientId) {
                $query->where('patient_id', $patientId);
            }
        }

        $consultations = $query->paginate(10);

        return Inertia::render('Consultations/Index', [
            'consultations' => $consultations,
            'canCreate' => !$user->isPatient(), // Patient tidak bisa create
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $user = Auth::user();

        // Patient tidak boleh akses create form langsung, harus melalui schedule booking
        if ($user->isPatient()) {
            return redirect()->route('schedules.index')
                ->with('info', 'Please select a schedule to book a consultation.');
        }

        $patients = \App\Models\Patient::with('user')->get();

        // Jika user adalah doctor, hanya tampilkan data dokter tersebut dan schedule miliknya
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            $doctors = \App\Models\Doctor::with('user')->where('id', $doctorId)->get();
            $schedules = \App\Models\Schedule::with('doctor.user')
                ->where('status', 'available')
                ->where('doctor_id', $doctorId)
                ->get();
        } else {
            $doctors = \App\Models\Doctor::with('user')->get();
            $schedules = \App\Models\Schedule::with('doctor.user')
                ->where('status', 'available')
                ->get();
        }

        return Inertia::render('Consultations/Create', [
            'patients' => $patients,
            'doctors' => $doctors,
            'schedules' => $schedules,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:doctors,id',
            'schedule_id' => 'required|exists:schedules,id',
            'booking_date' => 'required|date',
            'consultation_notes' => 'nullable|string',
            'status' => 'required|in:scheduled,completed,canceled',
        ]);

        // Jika user adalah patient, pastikan patient_id sesuai dengan user yang login
        if ($user->isPatient()) {
            $patientId = $user->getPatientId();
            if ($validated['patient_id'] != $patientId) {
                abort(403, 'You can only book consultations for yourself.');
            }
        }

        // Jika user adalah doctor, pastikan hanya bisa membuat konsultasi untuk diri sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($validated['doctor_id'] != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $schedule = Schedule::find($validated['schedule_id']);
        if ($schedule->status !== 'available') {
            return redirect()->back()
                ->withErrors(['schedule_id' => 'The selected schedule is not available.'])
                ->withInput();
        }

        // Jika user adalah doctor, pastikan schedule milik dokter tersebut
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($schedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        // Jika user adalah patient, pastikan schedule doctor_id sama dengan yang di request
        if ($user->isPatient()) {
            if ($schedule->doctor_id != $validated['doctor_id']) {
                abort(403, 'Invalid schedule selection.');
            }
        }

        Consultation::create($validated);

        $schedule->update(['status' => 'booked']);

        return redirect()->route('consultations.index')
            ->with('success', 'Consultation booked successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Consultation $consultation)
    {
        $user = Auth::user();

        // Jika user adalah doctor, pastikan hanya bisa melihat konsultasi sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($consultation->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        // Jika user adalah patient, pastikan hanya bisa melihat konsultasi sendiri
        if ($user->isPatient()) {
            $patientId = $user->getPatientId();
            if ($consultation->patient_id != $patientId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $consultation->load([
            'patient.user',
            'doctor.user',
            'schedule',
            'messages.sender'
        ]);

        $messages = $consultation->messages->map(function ($message) {
            return [
                'id' => $message->id,
                'sender_id' => $message->sender_id,
                'sender_name' => $message->sender->name,
                'sender_type' => $message->sender_type,
                'message' => $message->message,
                'timestamp' => $message->created_at->toISOString(),
                'is_read' => $message->is_read,
            ];
        });

        return Inertia::render('Consultations/Show', [
            'consultation' => $consultation,
            'messages' => $messages,
            'canEdit' => !$user->isPatient(),
            'canDelete' => !$user->isPatient(),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Consultation $consultation)
    {
        $user = Auth::user();

        // Patient tidak boleh edit konsultasi
        if ($user->isPatient()) {
            abort(403, 'Unauthorized action.');
        }

        // Jika user adalah doctor, pastikan hanya bisa mengedit konsultasi sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($consultation->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $consultation->load('patient.user', 'doctor.user', 'schedule.doctor.user');
        $patients = Patient::with('user')->get();

        // Jika user adalah doctor, hanya tampilkan data dokter tersebut dan schedule miliknya
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            $doctors = Doctor::with('user')->where('id', $doctorId)->get();
            $schedules = Schedule::with('doctor.user')
                ->where('doctor_id', $doctorId)
                ->where(function ($query) use ($consultation) {
                    $query->where('status', 'available')
                        ->orWhere('id', $consultation->schedule_id);
                })
                ->get();
        } else {
            $doctors = Doctor::with('user')->get();
            $schedules = Schedule::with('doctor.user')
                ->where('status', 'available')
                ->orWhere('id', $consultation->schedule_id)
                ->get();
        }

        return Inertia::render('Consultations/Edit', [
            'consultation' => $consultation,
            'patients' => $patients,
            'doctors' => $doctors,
            'schedules' => $schedules,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Consultation $consultation)
    {
        $user = Auth::user();

        // Patient tidak boleh update konsultasi
        if ($user->isPatient()) {
            abort(403, 'Unauthorized action.');
        }

        // Jika user adalah doctor, pastikan hanya bisa mengupdate konsultasi sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($consultation->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:doctors,id',
            'schedule_id' => 'required|exists:schedules,id',
            'booking_date' => 'required|date',
            'consultation_notes' => 'nullable|string',
            'status' => 'required|in:scheduled,completed,canceled',
        ]);

        // Jika user adalah doctor, pastikan tidak bisa mengubah doctor_id
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($validated['doctor_id'] != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $consultation->load('schedule');
        $schedule = $consultation->schedule;

        $newSchedule = Schedule::query()
            ->where('id', $validated['schedule_id'])
            ->where('id', '!=', $schedule->id)->first();

        if ($newSchedule && $newSchedule->status !== 'available') {
            return redirect()->back()
                ->withErrors(['schedule_id' => 'The selected schedule is not available.'])
                ->withInput();
        }

        // Jika user adalah doctor, pastikan schedule baru juga milik dokter tersebut
        if ($user->isDoctor() && $newSchedule) {
            $doctorId = $user->getDoctorId();
            if ($newSchedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        if ($newSchedule) {
            $schedule->update(['status' => 'available']);
            $newSchedule->update(['status' => 'booked']);
        }

        $consultation->update($validated);

        return redirect()->route('consultations.index')
            ->with('success', 'Consultation updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Consultation $consultation)
    {
        $user = Auth::user();

        // Patient tidak boleh hapus konsultasi
        if ($user->isPatient()) {
            abort(403, 'Unauthorized action.');
        }

        // Jika user adalah doctor, pastikan hanya bisa menghapus konsultasi sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($consultation->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $consultation->delete();

        return redirect()->route('consultations.index')
            ->with('success', 'Consultation deleted successfully.');
    }
}
