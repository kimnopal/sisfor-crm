import { Badge } from '@/components/ui/badge';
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
    ClipboardList,
    Stethoscope,
    TrendingUp,
    Users,
} from 'lucide-react';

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
    patient: Patient;
    doctor: Doctor;
    schedule: Schedule;
}

interface Stats {
    total_doctors: number;
    total_patients: number;
    total_schedules: number;
    total_consultations: number;
    available_schedules: number;
    scheduled_consultations: number;
    completed_consultations: number;
    canceled_consultations: number;
}

interface DashboardProps {
    stats: Stats;
    recentConsultations: Consultation[];
    upcomingSchedules: Schedule[];
    topDoctors: Doctor[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({
    stats,
    recentConsultations,
    upcomingSchedules,
    topDoctors,
}: DashboardProps) {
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
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Dashboard</h1>
                        <p className="text-muted-foreground">
                            Welcome to your CRM system overview
                        </p>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Doctors
                            </CardTitle>
                            <Stethoscope className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_doctors}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Registered doctors in system
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Patients
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_patients}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Registered patients in system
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
                                Out of {stats.total_schedules} total schedules
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Consultations
                            </CardTitle>
                            <ClipboardList className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_consultations}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {stats.scheduled_consultations} scheduled,{' '}
                                {stats.completed_consultations} completed
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Recent Consultations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarCheck className="h-5 w-5" />
                                Recent Consultations
                            </CardTitle>
                            <CardDescription>
                                Latest 5 consultations in the system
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
                                                    {
                                                        consultation.patient
                                                            .user.name
                                                    }{' '}
                                                    →{' '}
                                                    {
                                                        consultation.doctor.user
                                                            .name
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
                                    No consultations yet
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Upcoming Schedules */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Upcoming Schedules
                            </CardTitle>
                            <CardDescription>
                                Next 5 available doctor schedules
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {upcomingSchedules.length > 0 ? (
                                <div className="space-y-4">
                                    {upcomingSchedules.map((schedule) => (
                                        <Link
                                            key={schedule.id}
                                            href={`/schedules/${schedule.id}`}
                                            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium">
                                                    {schedule.doctor.user.name}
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
                                    No upcoming schedules
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Top Doctors */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Top Doctors by Consultations
                        </CardTitle>
                        <CardDescription>
                            Doctors with the most consultations
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {topDoctors.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Doctor Name</TableHead>
                                        <TableHead>Specialization</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead className="text-right">
                                            Consultations
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topDoctors.map((doctor) => (
                                        <TableRow key={doctor.id}>
                                            <TableCell className="font-medium">
                                                <Link
                                                    href={`/doctors/${doctor.id}`}
                                                    className="text-primary hover:underline"
                                                >
                                                    {doctor.user.name}
                                                </Link>
                                            </TableCell>
                                            <TableCell>
                                                {doctor.specialization}
                                            </TableCell>
                                            <TableCell>
                                                {doctor.user.email}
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
                                No doctor data available
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
