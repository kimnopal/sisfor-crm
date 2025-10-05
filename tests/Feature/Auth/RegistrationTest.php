<?php

use App\Models\User;

test('registration screen can be rendered', function () {
    $response = $this->get(route('register'));

    $response->assertStatus(200);
});

test('new users can register as patient', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'medical_record_number' => 'MRN-TEST-001',
        'birth_date' => '1990-01-01',
        'address' => 'Test Address 123',
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));

    // Assert user was created with patient role
    $user = User::where('email', 'test@example.com')->first();
    expect($user)->not->toBeNull();
    expect($user->role)->toBe('patient');

    // Assert patient profile was created
    expect($user->patient)->not->toBeNull();
    expect($user->patient->medical_record_number)->toBe('MRN-TEST-001');
    expect($user->patient->birth_date->format('Y-m-d'))->toBe('1990-01-01');
    expect($user->patient->address)->toBe('Test Address 123');
});
