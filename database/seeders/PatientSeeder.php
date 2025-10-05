<?php

namespace Database\Seeders;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class PatientSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get patient users
        $patientUsers = User::where('role', 'patient')->get();

        $patientProfiles = [
            [
                'medical_record_number' => 'MR' . date('Y') . '000001',
                'birth_date' => Carbon::create(1990, 5, 15),
                'address' => 'Jl. Sudirman No. 123, Jakarta Pusat',
            ],
            [
                'medical_record_number' => 'MR' . date('Y') . '000002',
                'birth_date' => Carbon::create(1985, 8, 22),
                'address' => 'Jl. Gatot Subroto No. 456, Jakarta Selatan',
            ],
            [
                'medical_record_number' => 'MR' . date('Y') . '000003',
                'birth_date' => Carbon::create(1992, 12, 3),
                'address' => 'Jl. Thamrin No. 789, Jakarta Pusat',
            ],
        ];

        foreach ($patientUsers as $index => $user) {
            if (isset($patientProfiles[$index])) {
                Patient::create([
                    'user_id' => $user->id,
                    'medical_record_number' => $patientProfiles[$index]['medical_record_number'],
                    'birth_date' => $patientProfiles[$index]['birth_date'],
                    'address' => $patientProfiles[$index]['address'],
                ]);
            }
        }
    }
}
