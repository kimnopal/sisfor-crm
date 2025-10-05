<?php

namespace Database\Seeders;

use App\Models\Doctor;
use App\Models\Schedule;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class ScheduleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $doctors = Doctor::all();

        // Create schedules for each doctor for the next 30 days
        foreach ($doctors as $doctor) {
            for ($i = 1; $i <= 30; $i++) {
                $date = Carbon::now()->addDays($i);

                // Skip weekends
                if ($date->isWeekend()) {
                    continue;
                }

                // Morning schedules (08:00 - 12:00)
                $morningSchedules = [
                    ['start_time' => '08:00:00', 'end_time' => '09:00:00'],
                    ['start_time' => '09:00:00', 'end_time' => '10:00:00'],
                    ['start_time' => '10:00:00', 'end_time' => '11:00:00'],
                    ['start_time' => '11:00:00', 'end_time' => '12:00:00'],
                ];

                // Afternoon schedules (13:00 - 17:00)
                $afternoonSchedules = [
                    ['start_time' => '13:00:00', 'end_time' => '14:00:00'],
                    ['start_time' => '14:00:00', 'end_time' => '15:00:00'],
                    ['start_time' => '15:00:00', 'end_time' => '16:00:00'],
                    ['start_time' => '16:00:00', 'end_time' => '17:00:00'],
                ];

                $allSchedules = array_merge($morningSchedules, $afternoonSchedules);

                foreach ($allSchedules as $schedule) {
                    Schedule::create([
                        'doctor_id' => $doctor->id,
                        'date' => $date->format('Y-m-d'),
                        'start_time' => $schedule['start_time'],
                        'end_time' => $schedule['end_time'],
                        'status' => 'available',
                    ]);
                }
            }
        }
    }
}
