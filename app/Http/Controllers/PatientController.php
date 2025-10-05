<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class PatientController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $patients = Patient::with('user')->paginate(10);

        return Inertia::render('Patients/Index', [
            'patients' => $patients,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Patients/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'medical_record_number' => 'required|string|max:255|unique:patients',
            'birth_date' => 'required|date',
            'address' => 'required|string',
        ]);

        DB::beginTransaction();

        try {
            // Create user
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => 'patient',
            ]);

            // Create patient profile
            Patient::create([
                'user_id' => $user->id,
                'medical_record_number' => $validated['medical_record_number'],
                'birth_date' => $validated['birth_date'],
                'address' => $validated['address'],
            ]);

            DB::commit();

            return redirect()->route('patients.index')
                ->with('success', 'Patient created successfully.');
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to create patient. Please try again.'
            ])->withInput();
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Patient $patient)
    {
        $patient->load('user', 'consultations');

        return Inertia::render('Patients/Show', [
            'patient' => $patient,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Patient $patient)
    {
        $patient->load('user');

        return Inertia::render('Patients/Edit', [
            'patient' => $patient,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Patient $patient)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $patient->user_id,
            'medical_record_number' => 'required|string|max:255|unique:patients,medical_record_number,' . $patient->id,
            'birth_date' => 'required|date',
            'address' => 'required|string',
        ]);

        DB::beginTransaction();

        try {
            // Update user
            $patient->user->update([
                'name' => $validated['name'],
                'email' => $validated['email'],
            ]);

            // Update patient profile
            $patient->update([
                'medical_record_number' => $validated['medical_record_number'],
                'birth_date' => $validated['birth_date'],
                'address' => $validated['address'],
            ]);

            DB::commit();

            return redirect()->route('patients.index')
                ->with('success', 'Patient updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to update patient. Please try again.'
            ])->withInput();
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Patient $patient)
    {
        $patient->delete();

        return redirect()->route('patients.index')
            ->with('success', 'Patient deleted successfully.');
    }
}
