# Fitur Konsultasi Chat

## Overview

Fitur ini memungkinkan pasien dan dokter untuk berkomunikasi melalui chat sederhana pada halaman detail konsultasi. Pesan akan langsung disimpan ke database tanpa memerlukan status online/offline.

## Database Structure

### Tabel: `consultation_messages`

```sql
- id: bigint (primary key)
- consultation_id: bigint (foreign key -> consultations)
- sender_id: bigint (foreign key -> users)
- sender_type: enum('doctor', 'patient')
- message: text
- is_read: boolean (default: false)
- created_at: timestamp
- updated_at: timestamp
```

## Backend Components

### 1. Model: `ConsultationMessage`

**Lokasi**: `app/Models/ConsultationMessage.php`

**Relationships**:

- `belongsTo(Consultation::class)` - Relasi ke konsultasi
- `belongsTo(User::class)` - Relasi ke pengirim pesan

### 2. Controller: `ConsultationMessageController`

**Lokasi**: `app/Http/Controllers/ConsultationMessageController.php`

**Methods**:

- `index(Consultation $consultation)` - Mengambil semua pesan untuk konsultasi tertentu
- `store(Request $request, Consultation $consultation)` - Menyimpan pesan baru
- `markAsRead(Consultation $consultation)` - Menandai pesan sebagai sudah dibaca

### 3. Routes

**Lokasi**: `routes/web.php`

```php
GET  /consultations/{consultation}/messages          - Mengambil semua pesan
POST /consultations/{consultation}/messages          - Mengirim pesan baru
POST /consultations/{consultation}/messages/read     - Tandai pesan sebagai sudah dibaca
```

## Frontend Components

### Interface TypeScript

```typescript
interface ChatMessage {
    id: number;
    sender_id: number;
    sender_name: string;
    sender_type: 'doctor' | 'patient';
    message: string;
    timestamp: string;
    is_read: boolean;
}
```

### Fitur UI

1. **Area Pesan**
    - Menampilkan avatar pengirim
    - Pesan dokter di sebelah kiri (background abu-abu)
    - Pesan pasien di sebelah kanan (background primary/biru)
    - Menampilkan nama dan waktu pengiriman
    - Auto-scroll ke pesan terbaru

2. **Input Pesan**
    - Input field dengan placeholder
    - Tombol Send
    - Support Enter key untuk mengirim
    - Disabled saat sedang mengirim pesan

3. **Empty State**
    - Menampilkan pesan "No messages yet" jika belum ada pesan

## Cara Penggunaan

### Mengirim Pesan (Frontend)

```typescript
const handleSendMessage = async () => {
    try {
        const response = await axios.post(
            `/consultations/${consultation.id}/messages`,
            { message: messageText },
        );
        setMessages([...messages, response.data]);
    } catch (error) {
        console.error('Failed to send message:', error);
    }
};
```

### Mengambil Pesan (Backend)

```php
$messages = $consultation->messages()
    ->with('sender')
    ->orderBy('created_at', 'asc')
    ->get();
```

### Authorization

- Sistem otomatis mendeteksi apakah user adalah doctor atau patient
- Hanya doctor dan patient yang terlibat dalam konsultasi yang bisa mengirim/melihat pesan

## Security

1. **Authentication**: Semua routes dilindungi middleware `auth`
2. **Authorization**: Controller memeriksa relasi user dengan konsultasi
3. **Validation**: Input pesan divalidasi (required, max 1000 karakter)
4. **XSS Protection**: Laravel otomatis escape output

## Pengembangan Selanjutnya

### Opsi Enhancement:

1. **Real-time Updates**
    - Implementasi Laravel Echo + Pusher/WebSocket
    - Notifikasi real-time saat ada pesan baru

2. **File Attachments**
    - Upload gambar/dokumen
    - Preview file dalam chat

3. **Read Receipts**
    - Indikator pesan sudah dibaca
    - Timestamp last seen

4. **Typing Indicator**
    - Tampilkan "is typing..." saat user mengetik

5. **Message History**
    - Pagination untuk pesan lama
    - Search dalam chat

6. **Push Notifications**
    - Email notification untuk pesan baru
    - Browser push notification

## Testing

### Manual Testing

1. Login sebagai patient
2. Buka detail konsultasi
3. Kirim pesan di chat
4. Login sebagai doctor (user lain)
5. Buka konsultasi yang sama
6. Lihat pesan dari patient dan balas

### Database Check

```sql
SELECT * FROM consultation_messages
WHERE consultation_id = 1
ORDER BY created_at ASC;
```

## Troubleshooting

### Pesan tidak terkirim

- Cek console browser untuk error
- Pastikan route sudah terdaftar: `php artisan route:list`
- Cek network tab untuk melihat request/response

### Pesan tidak muncul

- Refresh halaman
- Cek apakah data ada di database
- Pastikan relasi sudah di-load dengan benar

### Authorization error

- Pastikan user yang login adalah patient/doctor yang terlibat
- Cek log Laravel untuk detail error
