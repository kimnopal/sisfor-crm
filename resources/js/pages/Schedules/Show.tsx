import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Clock, Edit, User } from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Doctor {
    id: number;
    user: User;
    specialization: string;
    license_number: string;
}

interface Patient {
    id: number;
    user: User;
    medical_record_number: string;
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
}

interface Schedule {
    id: number;
    doctor_id: number;
    date: string;
    start_time: string;
    end_time: string;
    status: string;
    doctor: Doctor;
    consultations: Consultation[];
}

interface ShowProps {
    schedule: Schedule;
    canEdit: boolean;
    canDelete: boolean;
    canBook: boolean;
}

export default function Show({
    schedule,
    canEdit,
    canDelete,
    canBook,
}: ShowProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Schedules',
            href: '/schedules',
        },
        {
            title: `${schedule.doctor.user.name} - ${formatDate(schedule.date)}`,
            href: `/schedules/${schedule.id}`,
        },
    ];

    const formatTime = (timeString: string) => {
        // Handle both datetime and time-only formats
        if (timeString.includes('T')) {
            return new Date(timeString).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        }
        // For time-only format (HH:MM:SS or HH:MM)
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getStatusBadge = (status: string) => {
        const variants: { [key: string]: 'default' | 'secondary' } = {
            available: 'default',
            booked: 'secondary',
        };
        return (
            <Badge variant={variants[status] || 'secondary'}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Schedule - ${schedule.doctor.user.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/schedules">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold">
                                Schedule Details
                            </h1>
                            <p className="text-muted-foreground">
                                {schedule.doctor.user.name} -{' '}
                                {formatDate(schedule.date)}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {canBook && (
                            <Button asChild>
                                <Link href={`/schedules/${schedule.id}/book`}>
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Book Consultation
                                </Link>
                            </Button>
                        )}
                        {canEdit && (
                            <Button asChild variant="outline">
                                <Link href={`/schedules/${schedule.id}/edit`}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit Schedule
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Schedule Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Date
                                </p>
                                <p className="font-medium">
                                    {formatDate(schedule.date)}
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Start Time
                                    </p>
                                    <p className="font-medium">
                                        {formatTime(schedule.start_time)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        End Time
                                    </p>
                                    <p className="font-medium">
                                        {formatTime(schedule.end_time)}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Status
                                </p>
                                <div className="mt-1">
                                    {getStatusBadge(schedule.status)}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Doctor Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Name
                                </p>
                                <p className="font-medium">
                                    <Link
                                        href={`/doctors/${schedule.doctor.id}`}
                                        className="text-primary hover:underline"
                                    >
                                        {schedule.doctor.user.name}
                                    </Link>
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Email
                                </p>
                                <p className="font-medium">
                                    {schedule.doctor.user.email}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Specialization
                                </p>
                                <p className="font-medium">
                                    {schedule.doctor.specialization}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    License Number
                                </p>
                                <p className="font-medium">
                                    {schedule.doctor.license_number}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            Consultations
                        </CardTitle>
                        <CardDescription>
                            Consultations scheduled for this time slot (
                            {schedule.consultations.length})
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {schedule.consultations.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Patient</TableHead>
                                        <TableHead>MRN</TableHead>
                                        <TableHead>Booking Date</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Notes</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {schedule.consultations.map(
                                        (consultation) => (
                                            <TableRow key={consultation.id}>
                                                <TableCell>
                                                    <Link
                                                        href={`/patients/${consultation.patient.id}`}
                                                        className="text-primary hover:underline"
                                                    >
                                                        {
                                                            consultation.patient
                                                                .user.name
                                                        }
                                                    </Link>
                                                </TableCell>
                                                <TableCell>
                                                    {
                                                        consultation.patient
                                                            .medical_record_number
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    {new Date(
                                                        consultation.booking_date,
                                                    ).toLocaleString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            consultation.status ===
                                                            'completed'
                                                                ? 'secondary'
                                                                : consultation.status ===
                                                                    'canceled'
                                                                  ? 'destructive'
                                                                  : 'default'
                                                        }
                                                    >
                                                        {consultation.status
                                                            .charAt(0)
                                                            .toUpperCase() +
                                                            consultation.status.slice(
                                                                1,
                                                            )}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="max-w-xs truncate">
                                                    {consultation.consultation_notes ||
                                                        '-'}
                                                </TableCell>
                                            </TableRow>
                                        ),
                                    )}
                                </TableBody>
                            </Table>
                        ) : (
                            <p className="py-8 text-center text-muted-foreground">
                                No consultations scheduled for this time slot.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
