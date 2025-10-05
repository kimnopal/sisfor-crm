<?php

use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\ConsultationMessageController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\ScheduleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Resource routes for models
    Route::resource('doctors', DoctorController::class);
    Route::resource('patients', PatientController::class);
    Route::resource('schedules', ScheduleController::class);
    Route::resource('consultations', ConsultationController::class);

    // Custom route for booking consultation from schedule (for patients)
    Route::get('schedules/{schedule}/book', [ScheduleController::class, 'book'])->name('schedules.book');

    // Consultation messages routes
    Route::get('consultations/{consultation}/messages', [ConsultationMessageController::class, 'index'])->name('consultations.messages.index');
    Route::post('consultations/{consultation}/messages', [ConsultationMessageController::class, 'store'])->name('consultations.messages.store');
    Route::post('consultations/{consultation}/messages/read', [ConsultationMessageController::class, 'markAsRead'])->name('consultations.messages.read');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
