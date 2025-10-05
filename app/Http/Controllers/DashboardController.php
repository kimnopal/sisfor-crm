<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\Doctor;
use App\Models\Patient;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Jika user adalah doctor, tampilkan dashboard khusus dokter
        if ($user->isDoctor()) {
            return $this->doctorDashboard($user);
        }

        // Jika user adalah patient, tampilkan dashboard khusus patient (future)
        if ($user->isPatient()) {
            return $this->patientDashboard($user);
        }

        // Default: Admin Dashboard
        return $this->adminDashboard();
    }

    /**
     * Dashboard khusus untuk Admin
     */
    private function adminDashboard()
    {
        // Get statistics
        $stats = [
            'total_doctors' => Doctor::count(),
            'total_patients' => Patient::count(),
            'total_schedules' => Schedule::count(),
            'total_consultations' => Consultation::count(),
            'available_schedules' => Schedule::where('status', 'available')->count(),
            'scheduled_consultations' => Consultation::where('status', 'scheduled')->count(),
            'completed_consultations' => Consultation::where('status', 'completed')->count(),
            'canceled_consultations' => Consultation::where('status', 'canceled')->count(),
        ];

        // Get recent consultations
        $recentConsultations = Consultation::with(['patient.user', 'doctor.user', 'schedule'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // Get upcoming schedules (today and future)
        $upcomingSchedules = Schedule::with('doctor.user')
            ->where('date', '>=', now()->toDateString())
            ->where('status', 'available')
            ->orderBy('date', 'asc')
            ->limit(5)
            ->get();

        // Get doctors with most consultations
        $topDoctors = Doctor::with('user')
            ->withCount('consultations')
            ->orderBy('consultations_count', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentConsultations' => $recentConsultations,
            'upcomingSchedules' => $upcomingSchedules,
            'topDoctors' => $topDoctors,
        ]);
    }

    /**
     * Dashboard khusus untuk Doctor
     */
    private function doctorDashboard($user)
    {
        $doctorId = $user->getDoctorId();

        if (!$doctorId) {
            abort(403, 'Doctor profile not found.');
        }

        // Get doctor's statistics
        $stats = [
            'total_schedules' => Schedule::where('doctor_id', $doctorId)->count(),
            'available_schedules' => Schedule::where('doctor_id', $doctorId)
                ->where('status', 'available')
                ->count(),
            'total_consultations' => Consultation::where('doctor_id', $doctorId)->count(),
            'scheduled_consultations' => Consultation::where('doctor_id', $doctorId)
                ->where('status', 'scheduled')
                ->count(),
            'completed_consultations' => Consultation::where('doctor_id', $doctorId)
                ->where('status', 'completed')
                ->count(),
            'total_patients' => Consultation::where('doctor_id', $doctorId)
                ->distinct('patient_id')
                ->count('patient_id'),
        ];

        // Get today's schedules
        $todaySchedules = Schedule::with('consultations.patient.user')
            ->where('doctor_id', $doctorId)
            ->whereDate('date', now()->toDateString())
            ->orderBy('start_time', 'asc')
            ->get();

        // Get upcoming schedules (next 7 days)
        $upcomingSchedules = Schedule::where('doctor_id', $doctorId)
            ->where('date', '>', now()->toDateString())
            ->where('date', '<=', now()->addDays(7)->toDateString())
            ->orderBy('date', 'asc')
            ->orderBy('start_time', 'asc')
            ->limit(5)
            ->get();

        // Get recent consultations (last 5)
        $recentConsultations = Consultation::with(['patient.user', 'schedule'])
            ->where('doctor_id', $doctorId)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // Get upcoming consultations (scheduled)
        $upcomingConsultations = Consultation::with(['patient.user', 'schedule'])
            ->where('doctor_id', $doctorId)
            ->where('status', 'scheduled')
            ->orderBy('booking_date', 'asc')
            ->limit(5)
            ->get();

        // Get consultation statistics by month (last 6 months)
        $consultationsByMonth = Consultation::where('doctor_id', $doctorId)
            ->where('created_at', '>=', now()->subMonths(6))
            ->selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, COUNT(*) as count')
            ->groupBy('month')
            ->orderBy('month', 'asc')
            ->get();

        return Inertia::render('dashboard-doctor', [
            'stats' => $stats,
            'todaySchedules' => $todaySchedules,
            'upcomingSchedules' => $upcomingSchedules,
            'recentConsultations' => $recentConsultations,
            'upcomingConsultations' => $upcomingConsultations,
            'consultationsByMonth' => $consultationsByMonth,
        ]);
    }

    /**
     * Dashboard khusus untuk Patient
     */
    private function patientDashboard($user)
    {
        $patientId = $user->getPatientId();

        if (!$patientId) {
            abort(403, 'Patient profile not found.');
        }

        // Get patient's statistics
        $stats = [
            'total_consultations' => Consultation::where('patient_id', $patientId)->count(),
            'scheduled_consultations' => Consultation::where('patient_id', $patientId)
                ->where('status', 'scheduled')
                ->count(),
            'completed_consultations' => Consultation::where('patient_id', $patientId)
                ->where('status', 'completed')
                ->count(),
            'canceled_consultations' => Consultation::where('patient_id', $patientId)
                ->where('status', 'canceled')
                ->count(),
            'available_schedules' => Schedule::where('status', 'available')
                ->where('date', '>=', now()->toDateString())
                ->count(),
            'total_doctors' => Doctor::count(),
        ];

        // Get upcoming consultations (scheduled)
        $upcomingConsultations = Consultation::with(['doctor.user', 'schedule'])
            ->where('patient_id', $patientId)
            ->where('status', 'scheduled')
            ->orderBy('booking_date', 'asc')
            ->limit(5)
            ->get();

        // Get recent consultations (last 5)
        $recentConsultations = Consultation::with(['doctor.user', 'schedule'])
            ->where('patient_id', $patientId)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // Get available schedules (next 7 days)
        $availableSchedules = Schedule::with('doctor.user')
            ->where('status', 'available')
            ->where('date', '>=', now()->toDateString())
            ->where('date', '<=', now()->addDays(7)->toDateString())
            ->orderBy('date', 'asc')
            ->orderBy('start_time', 'asc')
            ->limit(6)
            ->get();

        // Get doctors patient has consulted with
        $myDoctors = Doctor::with('user')
            ->whereHas('consultations', function ($query) use ($patientId) {
                $query->where('patient_id', $patientId);
            })
            ->withCount(['consultations' => function ($query) use ($patientId) {
                $query->where('patient_id', $patientId);
            }])
            ->orderBy('consultations_count', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('dashboard-patient', [
            'stats' => $stats,
            'upcomingConsultations' => $upcomingConsultations,
            'recentConsultations' => $recentConsultations,
            'availableSchedules' => $availableSchedules,
            'myDoctors' => $myDoctors,
        ]);
    }
}
