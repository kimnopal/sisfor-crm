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
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Calendar,
    CalendarCheck,
    CalendarClock,
    Clock,
    Stethoscope,
    User,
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
    consultations_count?: number;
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
    created_at: string;
    doctor: Doctor;
    schedule: Schedule;
}

interface Stats {
    total_consultations: number;
    scheduled_consultations: number;
    completed_consultations: number;
    canceled_consultations: number;
    available_schedules: number;
    total_doctors: number;
}

interface DashboardPatientProps {
    stats: Stats;
    upcomingConsultations: Consultation[];
    recentConsultations: Consultation[];
    availableSchedules: Schedule[];
    myDoctors: Doctor[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function DashboardPatient({
    stats,
    upcomingConsultations,
    recentConsultations,
    availableSchedules,
    myDoctors,
}: DashboardPatientProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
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

    const getStatusBadge = (status: string) => {
        const variants: {
            [key: string]: 'default' | 'secondary' | 'destructive';
        } = {
            scheduled: 'default',
            completed: 'secondary',
            canceled: 'destructive',
        };
        return (
            <Badge variant={variants[status] || 'secondary'}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Patient Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">
                            Patient Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Welcome back! Here's your health overview
                        </p>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                My Consultations
                            </CardTitle>
                            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_consultations}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {stats.scheduled_consultations} upcoming
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Available Schedules
                            </CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.available_schedules}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Ready to book
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Completed
                            </CardTitle>
                            <CalendarClock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.completed_consultations}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Total completed visits
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Upcoming Consultations */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <CalendarCheck className="h-5 w-5" />
                                        Upcoming Consultations
                                    </CardTitle>
                                    <CardDescription>
                                        Your scheduled appointments
                                    </CardDescription>
                                </div>
                                <Button asChild variant="outline" size="sm">
                                    <Link href="/consultations">View All</Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {upcomingConsultations.length > 0 ? (
                                <div className="space-y-4">
                                    {upcomingConsultations.map(
                                        (consultation) => (
                                            <Link
                                                key={consultation.id}
                                                href={`/consultations/${consultation.id}`}
                                                className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                                            >
                                                <div className="space-y-1">
                                                    <p className="text-sm font-medium">
                                                        Dr.{' '}
                                                        {
                                                            consultation.doctor
                                                                .user.name
                                                        }
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {
                                                            consultation.doctor
                                                                .specialization
                                                        }
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatDateTime(
                                                            consultation.booking_date,
                                                        )}
                                                    </p>
                                                </div>
                                                {getStatusBadge(
                                                    consultation.status,
                                                )}
                                            </Link>
                                        ),
                                    )}
                                </div>
                            ) : (
                                <div className="py-8 text-center">
                                    <p className="text-sm text-muted-foreground">
                                        No upcoming consultations
                                    </p>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="mt-2"
                                    >
                                        <Link href="/schedules">
                                            Browse Available Schedules
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Available Schedules */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Calendar className="h-5 w-5" />
                                        Available Schedules
                                    </CardTitle>
                                    <CardDescription>
                                        Book your next appointment
                                    </CardDescription>
                                </div>
                                <Button asChild variant="outline" size="sm">
                                    <Link href="/schedules">View All</Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {availableSchedules.length > 0 ? (
                                <div className="space-y-4">
                                    {availableSchedules.map((schedule) => (
                                        <Link
                                            key={schedule.id}
                                            href={`/schedules/${schedule.id}`}
                                            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium">
                                                    Dr.{' '}
                                                    {schedule.doctor.user.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {
                                                        schedule.doctor
                                                            .specialization
                                                    }
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDate(schedule.date)}{' '}
                                                    •{' '}
                                                    {formatTime(
                                                        schedule.start_time,
                                                    )}{' '}
                                                    -{' '}
                                                    {formatTime(
                                                        schedule.end_time,
                                                    )}
                                                </p>
                                            </div>
                                            <Badge variant="default">
                                                Available
                                            </Badge>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    No available schedules at the moment
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Recent Consultations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Recent Consultations
                            </CardTitle>
                            <CardDescription>
                                Your consultation history
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {recentConsultations.length > 0 ? (
                                <div className="space-y-4">
                                    {recentConsultations.map((consultation) => (
                                        <Link
                                            key={consultation.id}
                                            href={`/consultations/${consultation.id}`}
                                            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium">
                                                    Dr.{' '}
                                                    {
                                                        consultation.doctor.user
                                                            .name
                                                    }
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {
                                                        consultation.doctor
                                                            .specialization
                                                    }
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDateTime(
                                                        consultation.booking_date,
                                                    )}
                                                </p>
                                            </div>
                                            {getStatusBadge(
                                                consultation.status,
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    No consultation history yet
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* My Doctors */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Stethoscope className="h-5 w-5" />
                                My Doctors
                            </CardTitle>
                            <CardDescription>
                                Doctors you've consulted with
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {myDoctors.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Doctor</TableHead>
                                            <TableHead>
                                                Specialization
                                            </TableHead>
                                            <TableHead className="text-right">
                                                Visits
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {myDoctors.map((doctor) => (
                                            <TableRow key={doctor.id}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4 text-muted-foreground" />
                                                        {doctor.user.name}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {doctor.specialization}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Badge variant="secondary">
                                                        {doctor.consultations_count ||
                                                            0}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <p className="py-8 text-center text-muted-foreground">
                                    No consultation history yet
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
