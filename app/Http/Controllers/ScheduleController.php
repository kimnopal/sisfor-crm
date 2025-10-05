<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ScheduleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();
        $query = Schedule::with('doctor.user');

        // Jika user adalah doctor, hanya tampilkan jadwal miliknya
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($doctorId) {
                $query->where('doctor_id', $doctorId);
            }
        }

        // Jika user adalah patient, hanya tampilkan jadwal yang available
        if ($user->isPatient()) {
            $query->where('status', 'available')
                ->where('date', '>=', now()->toDateString())
                ->orderBy('date', 'asc')
                ->orderBy('start_time', 'asc');
        }

        $schedules = $query->paginate(10);

        // Tambahkan flag untuk setiap schedule
        $schedules->getCollection()->transform(function ($schedule) use ($user) {
            $schedule->canEdit = !$user->isPatient();
            $schedule->canDelete = !$user->isPatient();
            $schedule->canBook = $user->isPatient() && $schedule->status === 'available';
            return $schedule;
        });

        return Inertia::render('Schedules/Index', [
            'schedules' => $schedules,
            'canCreate' => !$user->isPatient(), // Patient tidak bisa create
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $user = Auth::user();

        // Patient tidak boleh membuat jadwal
        if ($user->isPatient()) {
            abort(403, 'Patients are not allowed to create schedules.');
        }

        // Jika user adalah doctor, hanya tampilkan data dokter tersebut
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            $doctors = Doctor::with('user')->where('id', $doctorId)->get();
        } else {
            $doctors = Doctor::with('user')->get();
        }

        return Inertia::render('Schedules/Create', [
            'doctors' => $doctors,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = Auth::user();

        // Patient tidak boleh membuat jadwal
        if ($user->isPatient()) {
            abort(403, 'Patients are not allowed to create schedules.');
        }

        $validated = $request->validate([
            'doctor_id' => 'required|exists:doctors,id',
            'date' => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'status' => 'required|in:available,booked',
        ]);

        // Jika user adalah doctor, pastikan hanya bisa membuat jadwal untuk diri sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($validated['doctor_id'] != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        Schedule::create($validated);

        return redirect()->route('schedules.index')
            ->with('success', 'Schedule created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Schedule $schedule)
    {
        $user = Auth::user();

        // Jika user adalah doctor, pastikan hanya bisa melihat jadwal sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($schedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        // Jika user adalah patient, hanya bisa melihat jadwal yang available
        if ($user->isPatient()) {
            if ($schedule->status !== 'available') {
                abort(403, 'This schedule is not available.');
            }
        }

        $schedule->load('doctor.user', 'consultations.patient.user');

        return Inertia::render('Schedules/Show', [
            'schedule' => $schedule,
            'canEdit' => !$user->isPatient(),
            'canDelete' => !$user->isPatient(),
            'canBook' => $user->isPatient() && $schedule->status === 'available',
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Schedule $schedule)
    {
        $user = Auth::user();

        // Patient tidak boleh mengedit jadwal
        if ($user->isPatient()) {
            abort(403, 'Patients are not allowed to edit schedules.');
        }

        // Jika user adalah doctor, pastikan hanya bisa mengedit jadwal sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($schedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $schedule->load('doctor.user');

        // Jika user adalah doctor, hanya tampilkan data dokter tersebut
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            $doctors = Doctor::with('user')->where('id', $doctorId)->get();
        } else {
            $doctors = Doctor::with('user')->get();
        }

        return Inertia::render('Schedules/Edit', [
            'schedule' => $schedule,
            'doctors' => $doctors,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Schedule $schedule)
    {
        $user = Auth::user();

        // Patient tidak boleh mengupdate jadwal
        if ($user->isPatient()) {
            abort(403, 'Patients are not allowed to update schedules.');
        }

        // Jika user adalah doctor, pastikan hanya bisa mengupdate jadwal sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($schedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $validated = $request->validate([
            'doctor_id' => 'required|exists:doctors,id',
            'date' => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'status' => 'required|in:available,booked',
        ]);

        // Jika user adalah doctor, pastikan tidak bisa mengubah doctor_id
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($validated['doctor_id'] != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $schedule->update($validated);

        return redirect()->route('schedules.index')
            ->with('success', 'Schedule updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Schedule $schedule)
    {
        $user = Auth::user();

        // Patient tidak boleh menghapus jadwal
        if ($user->isPatient()) {
            abort(403, 'Patients are not allowed to delete schedules.');
        }

        // Jika user adalah doctor, pastikan hanya bisa menghapus jadwal sendiri
        if ($user->isDoctor()) {
            $doctorId = $user->getDoctorId();
            if ($schedule->doctor_id != $doctorId) {
                abort(403, 'Unauthorized action.');
            }
        }

        $schedule->delete();

        return redirect()->route('schedules.index')
            ->with('success', 'Schedule deleted successfully.');
    }

    /**
     * Show form to book a consultation from a schedule (for patients)
     */
    public function book(Schedule $schedule)
    {
        $user = Auth::user();

        // Hanya patient yang bisa book
        if (!$user->isPatient()) {
            abort(403, 'Only patients can book consultations.');
        }

        // Pastikan schedule available
        if ($schedule->status !== 'available') {
            return redirect()->route('schedules.index')
                ->with('error', 'This schedule is not available.');
        }

        $schedule->load('doctor.user');
        $patientId = $user->getPatientId();

        if (!$patientId) {
            abort(403, 'Patient profile not found.');
        }

        return Inertia::render('Schedules/Book', [
            'schedule' => $schedule,
            'patientId' => $patientId,
        ]);
    }
}
