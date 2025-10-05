import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    CalendarCheck,
    Clock,
    Stethoscope,
} from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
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

interface BookProps {
    schedule: Schedule;
    patientId: number;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Schedules',
        href: '/schedules',
    },
    {
        title: 'Book Consultation',
        href: '#',
    },
];

export default function Book({ schedule, patientId }: BookProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatTime = (timeString: string) => {
        if (timeString.includes('T')) {
            return new Date(timeString).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        }
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Book Consultation" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center gap-4">
                    <Link href="/schedules">
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">
                            Book Consultation
                        </h1>
                        <p className="text-muted-foreground">
                            Book a consultation appointment with the doctor
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Schedule Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule Details</CardTitle>
                            <CardDescription>
                                Information about the selected schedule
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                                <Stethoscope className="mt-1 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        Doctor
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {schedule.doctor.user.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {schedule.doctor.specialization}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Calendar className="mt-1 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Date</p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatDate(schedule.date)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="mt-1 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Time</p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatTime(schedule.start_time)} -{' '}
                                        {formatTime(schedule.end_time)}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Booking Form */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarCheck className="h-5 w-5" />
                                Consultation Booking
                            </CardTitle>
                            <CardDescription>
                                Fill in the details for your consultation
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form
                                method="post"
                                action="/consultations"
                                className="space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        {/* Hidden fields */}
                                        <input
                                            type="hidden"
                                            name="patient_id"
                                            value={patientId}
                                        />
                                        <input
                                            type="hidden"
                                            name="doctor_id"
                                            value={schedule.doctor_id}
                                        />
                                        <input
                                            type="hidden"
                                            name="schedule_id"
                                            value={schedule.id}
                                        />
                                        <input
                                            type="hidden"
                                            name="booking_date"
                                            value={schedule.date}
                                        />
                                        <input
                                            type="hidden"
                                            name="status"
                                            value="scheduled"
                                        />

                                        <div className="space-y-2">
                                            <Label htmlFor="consultation_notes">
                                                Notes (Optional)
                                            </Label>
                                            <Textarea
                                                id="consultation_notes"
                                                name="consultation_notes"
                                                placeholder="Enter any notes or concerns you'd like to discuss..."
                                                rows={5}
                                            />
                                            {errors.consultation_notes && (
                                                <p className="text-sm text-destructive">
                                                    {errors.consultation_notes}
                                                </p>
                                            )}
                                        </div>

                                        {errors.patient_id && (
                                            <p className="text-sm text-destructive">
                                                {errors.patient_id}
                                            </p>
                                        )}
                                        {errors.doctor_id && (
                                            <p className="text-sm text-destructive">
                                                {errors.doctor_id}
                                            </p>
                                        )}
                                        {errors.schedule_id && (
                                            <p className="text-sm text-destructive">
                                                {errors.schedule_id}
                                            </p>
                                        )}
                                        {errors.booking_date && (
                                            <p className="text-sm text-destructive">
                                                {errors.booking_date}
                                            </p>
                                        )}
                                        {errors.status && (
                                            <p className="text-sm text-destructive">
                                                {errors.status}
                                            </p>
                                        )}

                                        <div className="flex items-center gap-2">
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                                className="flex-1"
                                            >
                                                {processing
                                                    ? 'Booking...'
                                                    : 'Confirm Booking'}
                                            </Button>
                                            <Link href="/schedules">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                >
                                                    Cancel
                                                </Button>
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>
                </div>

                {/* Information Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Important Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                            <li>
                                Please arrive 10-15 minutes before your
                                scheduled appointment time.
                            </li>
                            <li>
                                Bring any relevant medical documents or test
                                results.
                            </li>
                            <li>
                                You can add notes or concerns in the form above
                                to help the doctor prepare for your
                                consultation.
                            </li>
                            <li>
                                If you need to cancel or reschedule, please do
                                so at least 24 hours in advance.
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
