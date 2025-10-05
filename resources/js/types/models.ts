// Types for Doctor module

export interface User {
    id: number;
    name: string;
    email: string;
}

export interface Doctor {
    id: number;
    user_id: number;
    specialization: string;
    license_number: string;
    created_at: string;
    updated_at: string;
    user: User;
    schedules?: Schedule[];
    consultations?: Consultation[];
}

export interface Schedule {
    id: number;
    doctor_id: number;
    date: string;
    start_time: string;
    end_time: string;
    status: 'available' | 'unavailable';
    created_at: string;
    updated_at: string;
}

export interface Patient {
    id: number;
    user_id: number;
    medical_record_number: string;
    birth_date: string;
    address: string;
    created_at: string;
    updated_at: string;
    user: User;
}

export interface Consultation {
    id: number;
    patient_id: number;
    doctor_id: number;
    schedule_id: number;
    booking_date: string;
    consultation_notes?: string;
    status: 'scheduled' | 'completed' | 'cancelled';
    created_at: string;
    updated_at: string;
    patient: Patient;
    doctor: Doctor;
    schedule: Schedule;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
}
