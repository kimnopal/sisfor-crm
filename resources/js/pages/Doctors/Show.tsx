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
import {
    ArrowLeft,
    Calendar,
    ClipboardList,
    Edit,
    Mail,
    User,
} from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Schedule {
    id: number;
    date: string;
    start_time: string;
    end_time: string;
    status: string;
}

interface Consultation {
    id: number;
    booking_date: string;
    status: string;
    patient: {
        id: number;
        user: {
            name: string;
        };
    };
}

interface Doctor {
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

interface ShowProps {
    doctor: Doctor;
}

export default function Show({ doctor }: ShowProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Doctors',
            href: '/doctors',
        },
        {
            title: doctor.user.name,
            href: `/doctors/${doctor.id}`,
        },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatTime = (timeString: string) => {
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString(
            'en-US',
            {
                hour: '2-digit',
                minute: '2-digit',
            },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Doctor - ${doctor.user.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => window.history.back()}
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold">
                                {doctor.user.name}
                            </h1>
                            <p className="text-muted-foreground">
                                Doctor Details
                            </p>
                        </div>
                    </div>
                    <Link href={`/doctors/${doctor.id}/edit`}>
                        <Button>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Doctor Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Doctor Information</CardTitle>
                            <CardDescription>
                                Personal and professional details
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                                <User className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Name</p>
                                    <p className="text-sm text-muted-foreground">
                                        {doctor.user.name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Email</p>
                                    <p className="text-sm text-muted-foreground">
                                        {doctor.user.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <ClipboardList className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        Specialization
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {doctor.specialization}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <ClipboardList className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        License Number
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {doctor.license_number}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Statistics */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Statistics</CardTitle>
                            <CardDescription>
                                Overview of schedules and consultations
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-8 w-8 text-blue-500" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            Total Schedules
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {doctor.schedules?.length || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-3">
                                    <ClipboardList className="h-8 w-8 text-green-500" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            Total Consultations
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {doctor.consultations?.length || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Schedules */}
                {doctor.schedules && doctor.schedules.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedules</CardTitle>
                            <CardDescription>
                                Doctor's available schedules
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Start Time</TableHead>
                                        <TableHead>End Time</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {doctor.schedules.map((schedule) => (
                                        <TableRow key={schedule.id}>
                                            <TableCell>
                                                {formatDate(schedule.date)}
                                            </TableCell>
                                            <TableCell>
                                                {formatTime(
                                                    schedule.start_time,
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {formatTime(schedule.end_time)}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        schedule.status ===
                                                        'available'
                                                            ? 'default'
                                                            : 'secondary'
                                                    }
                                                >
                                                    {schedule.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}

                {/* Consultations */}
                {doctor.consultations && doctor.consultations.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Consultations</CardTitle>
                            <CardDescription>
                                Latest consultation records
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Patient</TableHead>
                                        <TableHead>Booking Date</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {doctor.consultations.map(
                                        (consultation) => (
                                            <TableRow key={consultation.id}>
                                                <TableCell>
                                                    {
                                                        consultation.patient
                                                            .user.name
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    {formatDate(
                                                        consultation.booking_date,
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            consultation.status ===
                                                            'completed'
                                                                ? 'default'
                                                                : consultation.status ===
                                                                    'scheduled'
                                                                  ? 'secondary'
                                                                  : 'destructive'
                                                        }
                                                    >
                                                        {consultation.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ),
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
