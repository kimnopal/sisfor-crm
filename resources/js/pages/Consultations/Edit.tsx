import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Patient {
    id: number;
    user: User;
    medical_record_number: string;
}

interface Doctor {
    id: number;
    user: User;
    specialization: string;
}

interface Schedule {
    id: number;
    doctor_id: number;
    date: string;
    start_time: string;
    end_time: string;
    status: string;
    doctor: Doctor;
}

interface Consultation {
    id: number;
    patient_id: number;
    doctor_id: number;
    schedule_id: number;
    booking_date: string;
    consultation_notes: string | null;
    status: string;
    patient: Patient;
    doctor: Doctor;
    schedule: Schedule;
}

interface EditProps {
    consultation: Consultation;
    patients: Patient[];
    doctors: Doctor[];
    schedules: Schedule[];
}

export default function Edit({
    consultation,
    patients,
    doctors,
    schedules,
}: EditProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Consultations',
            href: '/consultations',
        },
        {
            title: `${consultation.patient.user.name} - ${consultation.doctor.user.name}`,
            href: `/consultations/${consultation.id}`,
        },
        {
            title: 'Edit',
            href: `/consultations/${consultation.id}/edit`,
        },
    ];

    // Extract datetime for datetime-local input (format: YYYY-MM-DDTHH:MM)
    const extractDateTime = (dateString: string) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    const { data, setData, put, processing, errors } = useForm({
        patient_id: consultation.patient_id.toString(),
        doctor_id: consultation.doctor_id.toString(),
        schedule_id: consultation.schedule_id.toString(),
        booking_date: extractDateTime(consultation.booking_date),
        consultation_notes: consultation.consultation_notes || '',
        status: consultation.status,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/consultations/${consultation.id}`);
    };

    // Filter schedules based on selected doctor
    const filteredSchedules = data.doctor_id
        ? schedules.filter(
              (schedule) => schedule.doctor_id.toString() === data.doctor_id,
          )
        : schedules;

    const formatScheduleLabel = (schedule: Schedule) => {
        const date = new Date(schedule.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
        const formatTime = (timeString: string) => {
            if (timeString.includes('T')) {
                return new Date(timeString).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                });
            }
            const [hours, minutes] = timeString.split(':');
            const timeDate = new Date();
            timeDate.setHours(parseInt(hours), parseInt(minutes));
            return timeDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        };
        return `${date} - ${formatTime(schedule.start_time)} to ${formatTime(schedule.end_time)}`;
    };

    console.log(data);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head
                title={`Edit Consultation - ${consultation.patient.user.name}`}
            />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <Card className="mx-auto w-full">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => window.history.back()}
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div>
                                <CardTitle>Edit Consultation</CardTitle>
                                <CardDescription>
                                    Update consultation information
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="patient_id">
                                    Patient{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={data.patient_id}
                                    onValueChange={(value) =>
                                        setData('patient_id', value)
                                    }
                                >
                                    <SelectTrigger id="patient_id">
                                        <SelectValue placeholder="Select a patient" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {patients.map((patient) => (
                                            <SelectItem
                                                key={patient.id}
                                                value={patient.id.toString()}
                                            >
                                                {patient.user.name} - MRN:{' '}
                                                {patient.medical_record_number}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.patient_id && (
                                    <p className="text-sm text-destructive">
                                        {errors.patient_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="doctor_id">
                                    Doctor{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={data.doctor_id}
                                    onValueChange={(value) => {
                                        setData('doctor_id', value);
                                        // Reset schedule when doctor changes
                                        if (
                                            value !==
                                            consultation.doctor_id.toString()
                                        ) {
                                            setData('schedule_id', '');
                                        }
                                    }}
                                >
                                    <SelectTrigger id="doctor_id">
                                        <SelectValue placeholder="Select a doctor" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {doctors.map((doctor) => (
                                            <SelectItem
                                                key={doctor.id}
                                                value={doctor.id.toString()}
                                            >
                                                {doctor.user.name} -{' '}
                                                {doctor.specialization}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.doctor_id && (
                                    <p className="text-sm text-destructive">
                                        {errors.doctor_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="schedule_id">
                                    Schedule{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={data.schedule_id}
                                    onValueChange={(value) =>
                                        setData('schedule_id', value)
                                    }
                                    disabled={!data.doctor_id}
                                >
                                    <SelectTrigger id="schedule_id">
                                        <SelectValue
                                            placeholder={
                                                data.doctor_id
                                                    ? 'Select a schedule'
                                                    : 'Select a doctor first'
                                            }
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredSchedules.length === 0 ? (
                                            <div className="p-2 text-sm text-muted-foreground">
                                                No available schedules for this
                                                doctor
                                            </div>
                                        ) : (
                                            filteredSchedules.map(
                                                (schedule) => (
                                                    <SelectItem
                                                        key={schedule.id}
                                                        value={schedule.id.toString()}
                                                    >
                                                        {formatScheduleLabel(
                                                            schedule,
                                                        )}
                                                    </SelectItem>
                                                ),
                                            )
                                        )}
                                    </SelectContent>
                                </Select>
                                {errors.schedule_id && (
                                    <p className="text-sm text-destructive">
                                        {errors.schedule_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="booking_date">
                                    Booking Date{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="booking_date"
                                    type="datetime-local"
                                    value={data.booking_date}
                                    onChange={(e) =>
                                        setData('booking_date', e.target.value)
                                    }
                                />
                                {errors.booking_date && (
                                    <p className="text-sm text-destructive">
                                        {errors.booking_date}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="consultation_notes">
                                    Consultation Notes
                                </Label>
                                <Textarea
                                    id="consultation_notes"
                                    value={data.consultation_notes}
                                    onChange={(e) =>
                                        setData(
                                            'consultation_notes',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Enter consultation notes, diagnosis, treatment, etc."
                                    rows={5}
                                />
                                {errors.consultation_notes && (
                                    <p className="text-sm text-destructive">
                                        {errors.consultation_notes}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="status">
                                    Status{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={data.status}
                                    onValueChange={(value) =>
                                        setData('status', value)
                                    }
                                >
                                    <SelectTrigger id="status">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="scheduled">
                                            Scheduled
                                        </SelectItem>
                                        <SelectItem value="completed">
                                            Completed
                                        </SelectItem>
                                        <SelectItem value="canceled">
                                            Canceled
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.status && (
                                    <p className="text-sm text-destructive">
                                        {errors.status}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing
                                        ? 'Updating...'
                                        : 'Update Consultation'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
