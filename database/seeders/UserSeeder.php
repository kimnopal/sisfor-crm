<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create Admin User
        User::create([
            'name' => 'Administrator',
            'email' => 'naufal@example.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Create Sample Doctor Users
        $doctorUsers = [
            [
                'name' => 'Dr. Ahmad Wijaya',
                'email' => 'ahmad.wijaya@sisfocrm.com',
                'password' => Hash::make('password'),
                'role' => 'doctor',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Dr. Sari Indrawati',
                'email' => 'sari.indrawati@sisfocrm.com',
                'password' => Hash::make('password'),
                'role' => 'doctor',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Dr. Budi Santoso',
                'email' => 'budi.santoso@sisfocrm.com',
                'password' => Hash::make('password'),
                'role' => 'doctor',
                'email_verified_at' => now(),
            ],
        ];

        foreach ($doctorUsers as $doctorUser) {
            User::create($doctorUser);
        }

        // Create Sample Patient Users
        $patientUsers = [
            [
                'name' => 'John Doe',
                'email' => 'john.doe@example.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane.smith@example.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Mike Johnson',
                'email' => 'mike.johnson@example.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'email_verified_at' => now(),
            ],
        ];

        foreach ($patientUsers as $patientUser) {
            User::create($patientUser);
        }
    }
}
