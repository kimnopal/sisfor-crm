<?php

namespace Database\Seeders;

use App\Models\Doctor;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DoctorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get doctor users
        $doctorUsers = User::where('role', 'doctor')->get();

        $doctorProfiles = [
            [
                'specialization' => 'Kardiologi',
                'license_number' => 'STR-KRD-001',
            ],
            [
                'specialization' => 'Neurologi',
                'license_number' => 'STR-NEU-002',
            ],
            [
                'specialization' => 'Pediatri',
                'license_number' => 'STR-PED-003',
            ],
        ];

        foreach ($doctorUsers as $index => $user) {
            if (isset($doctorProfiles[$index])) {
                Doctor::create([
                    'user_id' => $user->id,
                    'specialization' => $doctorProfiles[$index]['specialization'],
                    'license_number' => $doctorProfiles[$index]['license_number'],
                ]);
            }
        }
    }
}
