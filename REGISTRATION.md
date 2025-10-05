# Registration System

## Overview

Sistem registrasi pada aplikasi ini dikhususkan untuk **pasien (patient)** saja. User dengan role `doctor` dan `admin` harus dibuat melalui dashboard admin.

## User Roles

### Patient (Pasien)

- Dapat mendaftar sendiri melalui halaman `/register`
- Role otomatis di-assign sebagai `patient`
- Wajib mengisi data lengkap termasuk:
    - Nama lengkap
    - Email
    - Password
    - Medical Record Number (Nomor Rekam Medis)
    - Tanggal lahir
    - Alamat lengkap

### Doctor (Dokter)

- **TIDAK dapat mendaftar sendiri**
- Harus dibuat oleh admin melalui menu "Doctors" di dashboard
- Data yang diperlukan:
    - Informasi user (nama, email, password)
    - Specialization (Spesialisasi)
    - License Number (Nomor Izin Praktik)

### Admin

- **TIDAK dapat mendaftar sendiri**
- Dibuat melalui seeder atau langsung di database
- Memiliki akses penuh ke seluruh sistem

## Registration Flow untuk Patient

1. User mengakses halaman landing (`/`)
2. Klik tombol "Create Free Account" atau "Sign Up"
3. Isi form registrasi dengan data lengkap:
    ```
    - Full Name
    - Email Address
    - Medical Record Number (e.g., MRN-2025-001)
    - Birth Date
    - Address
    - Password
    - Confirm Password
    ```
4. Submit form
5. Sistem akan:
    - Memvalidasi data input
    - Membuat user dengan role `patient`
    - Membuat entitas patient yang terhubung dengan user
    - Login otomatis
    - Redirect ke dashboard patient

## Database Transaction

Proses registrasi menggunakan database transaction untuk memastikan konsistensi data:

- Jika pembuatan user gagal, tidak akan ada data yang tersimpan
- Jika pembuatan patient profile gagal, user juga tidak akan tersimpan
- Rollback otomatis jika terjadi error

## Validation Rules

### Name

- Required
- String
- Maksimal 255 karakter

### Email

- Required
- Format email valid
- Lowercase
- Maksimal 255 karakter
- Unique (tidak boleh ada duplikasi)

### Password

- Required
- Minimal 8 karakter
- Harus dikonfirmasi (password_confirmation)

### Medical Record Number

- Required
- String
- Maksimal 255 karakter
- Unique (tidak boleh ada duplikasi)

### Birth Date

- Required
- Format date
- Harus sebelum hari ini (before:today)

### Address

- Required
- String
- Maksimal 500 karakter

## Security Features

1. **Password Hashing**: Menggunakan Laravel's Hash facade dengan bcrypt
2. **Email Verification**: Siap diaktifkan (saat ini optional)
3. **CSRF Protection**: Otomatis oleh Laravel
4. **Role-based Access**: User patient hanya dapat mengakses fitur tertentu
5. **Database Transaction**: Mencegah data inconsistency

## Testing

Untuk menjalankan test registrasi:

```bash
php artisan test --filter=RegistrationTest
```

Test coverage:

- ✅ Halaman registrasi dapat diakses
- ✅ User dapat mendaftar dengan data lengkap
- ✅ Role otomatis di-assign sebagai patient
- ✅ Patient profile otomatis dibuat
- ✅ Validasi data input
