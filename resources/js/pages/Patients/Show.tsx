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
    FileText,
    Mail,
    MapPin,
    User,
} from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Consultation {
    id: number;
    booking_date: string;
    status: string;
    consultation_notes: string | null;
    doctor: {
        id: number;
        user: {
            name: string;
        };
        specialization: string;
    };
}

interface Patient {
    id: number;
    user_id: number;
    medical_record_number: string;
    birth_date: string;
    address: string;
    created_at: string;
    updated_at: string;
    user: User;
    consultations?: Consultation[];
}

interface ShowProps {
    patient: Patient;
}

export default function Show({ patient }: ShowProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Patients',
            href: '/patients',
        },
        {
            title: patient.user.name,
            href: `/patients/${patient.id}`,
        },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const calculateAge = (birthDate: string) => {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < birth.getDate())
        ) {
            age--;
        }
        return age;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Patient - ${patient.user.name}`} />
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
                                {patient.user.name}
                            </h1>
                            <p className="text-muted-foreground">
                                Patient Details
                            </p>
                        </div>
                    </div>
                    <Link href={`/patients/${patient.id}/edit`}>
                        <Button>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Patient Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Patient Information</CardTitle>
                            <CardDescription>
                                Personal details and contact information
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                                <User className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Name</p>
                                    <p className="text-sm text-muted-foreground">
                                        {patient.user.name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Email</p>
                                    <p className="text-sm text-muted-foreground">
                                        {patient.user.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <FileText className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        Medical Record Number
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {patient.medical_record_number}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        Birth Date
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatDate(patient.birth_date)} (
                                        {calculateAge(patient.birth_date)} years
                                        old)
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 text-muted-foreground" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">
                                        Address
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {patient.address}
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
                                Overview of consultations
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-3">
                                    <ClipboardList className="h-8 w-8 text-blue-500" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            Total Consultations
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {patient.consultations?.length || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-8 w-8 text-green-500" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            Member Since
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {formatDate(patient.created_at)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Consultations */}
                {patient.consultations && patient.consultations.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Consultation History</CardTitle>
                            <CardDescription>
                                Previous and upcoming consultations
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Doctor</TableHead>
                                        <TableHead>Specialization</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Notes</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {patient.consultations.map(
                                        (consultation) => (
                                            <TableRow key={consultation.id}>
                                                <TableCell>
                                                    {formatDate(
                                                        consultation.booking_date,
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    {
                                                        consultation.doctor.user
                                                            .name
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    {
                                                        consultation.doctor
                                                            .specialization
                                                    }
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
                                                <TableCell>
                                                    {consultation.consultation_notes ||
                                                        '-'}
                                                </TableCell>
                                            </TableRow>
                                        ),
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}

                {patient.consultations &&
                    patient.consultations.length === 0 && (
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center py-8">
                                <ClipboardList className="h-12 w-12 text-muted-foreground" />
                                <h3 className="mt-4 text-lg font-medium">
                                    No Consultations Yet
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    This patient hasn't had any consultations
                                    yet.
                                </p>
                            </CardContent>
                        </Card>
                    )}
            </div>
        </AppLayout>
    );
}
