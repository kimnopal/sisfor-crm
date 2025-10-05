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
    Activity,
    Calendar,
    CalendarCheck,
    ClipboardList,
    Clock,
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

interface Schedule {
    id: number;
    doctor_id: number;
    date: string;
    start_time: string;
    end_time: string;
    status: string;
    consultations?: Consultation[];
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
    schedule?: Schedule;
}

interface Stats {
    total_schedules: number;
    available_schedules: number;
    total_consultations: number;
    scheduled_consultations: number;
    completed_consultations: number;
    total_patients: number;
}

interface ConsultationByMonth {
    month: string;
    count: number;
}

interface DashboardDoctorProps {
    stats: Stats;
    todaySchedules: Schedule[];
    upcomingSchedules: Schedule[];
    recentConsultations: Consultation[];
    upcomingConsultations: Consultation[];
    consultationsByMonth: ConsultationByMonth[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function DashboardDoctor({
    stats,
    todaySchedules,
    upcomingSchedules,
    recentConsultations,
    upcomingConsultations,
}: DashboardDoctorProps) {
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
            <Head title="Doctor Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Doctor Dashboard</h1>
                        <p className="text-muted-foreground">
                            Welcome to your personal dashboard
                        </p>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                My Schedules
                            </CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_schedules}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {stats.available_schedules} available slots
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
                                Unique patients served
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Today's Schedule */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            Today's Schedule
                        </CardTitle>
                        <CardDescription>
                            Your appointments for today
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {todaySchedules.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Patient</TableHead>
                                        <TableHead>Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {todaySchedules.map((schedule) => (
                                        <TableRow key={schedule.id}>
                                            <TableCell className="font-medium">
                                                {formatTime(
                                                    schedule.start_time,
                                                )}{' '}
                                                -{' '}
                                                {formatTime(schedule.end_time)}
                                            </TableCell>
                                            <TableCell>
                                                {getStatusBadge(
                                                    schedule.status,
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {schedule.consultations &&
                                                schedule.consultations.length >
                                                    0
                                                    ? schedule.consultations[0]
                                                          .patient.user.name
                                                    : '-'}
                                            </TableCell>
                                            <TableCell>
                                                <Link
                                                    href={`/schedules/${schedule.id}`}
                                                    className="text-sm text-primary hover:underline"
                                                >
                                                    View Details
                                                </Link>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                            <p className="py-8 text-center text-sm text-muted-foreground">
                                No schedules for today
                            </p>
                        )}
                    </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Upcoming Consultations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarCheck className="h-5 w-5" />
                                Upcoming Consultations
                            </CardTitle>
                            <CardDescription>
                                Your scheduled consultations
                            </CardDescription>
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
                                                        {
                                                            consultation.patient
                                                                .user.name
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
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    No upcoming consultations
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Consultations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                Recent Consultations
                            </CardTitle>
                            <CardDescription>
                                Your latest consultations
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
                                                    }
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDateTime(
                                                        consultation.created_at,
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
                                    No recent consultations
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Upcoming Schedules */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Upcoming Schedules (Next 7 Days)
                        </CardTitle>
                        <CardDescription>
                            Your scheduled slots for the next week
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
                                                {formatDate(schedule.date)}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {formatTime(
                                                    schedule.start_time,
                                                )}{' '}
                                                -{' '}
                                                {formatTime(schedule.end_time)}
                                            </p>
                                        </div>
                                        {getStatusBadge(schedule.status)}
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
        </AppLayout>
    );
}
