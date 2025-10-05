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
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { Head, Link, router } from '@inertiajs/react';
import {
    Calendar,
    Edit,
    Eye,
    MoreHorizontal,
    Plus,
    Trash2,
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
    created_at: string;
    updated_at: string;
    doctor: Doctor;
    canEdit: boolean;
    canDelete: boolean;
    canBook: boolean;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface SchedulesIndexProps {
    schedules: {
        data: Schedule[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        links: PaginationLink[];
    };
    canCreate: boolean;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Schedules',
        href: '/schedules',
    },
];

export default function Index({ schedules, canCreate }: SchedulesIndexProps) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this schedule?')) {
            router.delete(`/schedules/${id}`);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatTime = (timeString: string) => {
        // Handle both full datetime and time-only strings
        const date = timeString.includes('T')
            ? new Date(timeString)
            : new Date(`2000-01-01T${timeString}`);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Schedules" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Doctor Schedules</CardTitle>
                            <CardDescription>
                                Manage doctor availability and schedules
                            </CardDescription>
                        </div>
                        {canCreate && (
                            <Link href="/schedules/create">
                                <Button>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add Schedule
                                </Button>
                            </Link>
                        )}
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Doctor</TableHead>
                                    <TableHead>Specialization</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {schedules.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            className="text-center"
                                        >
                                            No schedules found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    schedules.data.map((schedule) => (
                                        <TableRow key={schedule.id}>
                                            <TableCell className="font-medium">
                                                {schedule.doctor.user.name}
                                            </TableCell>
                                            <TableCell>
                                                {schedule.doctor.specialization}
                                            </TableCell>
                                            <TableCell>
                                                {formatDate(schedule.date)}
                                            </TableCell>
                                            <TableCell>
                                                {formatTime(
                                                    schedule.start_time,
                                                )}{' '}
                                                -{' '}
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
                                                    {schedule.status
                                                        .charAt(0)
                                                        .toUpperCase() +
                                                        schedule.status.slice(
                                                            1,
                                                        )}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger
                                                        asChild
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            className="h-8 w-8 p-0"
                                                        >
                                                            <span className="sr-only">
                                                                Open menu
                                                            </span>
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>
                                                            Actions
                                                        </DropdownMenuLabel>
                                                        <DropdownMenuItem
                                                            asChild
                                                        >
                                                            <Link
                                                                href={`/schedules/${schedule.id}`}
                                                            >
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                View
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        {schedule.canBook && (
                                                            <DropdownMenuItem
                                                                asChild
                                                            >
                                                                <Link
                                                                    href={`/schedules/${schedule.id}/book`}
                                                                >
                                                                    <Calendar className="mr-2 h-4 w-4" />
                                                                    Book
                                                                    Consultation
                                                                </Link>
                                                            </DropdownMenuItem>
                                                        )}
                                                        {schedule.canEdit && (
                                                            <DropdownMenuItem
                                                                asChild
                                                            >
                                                                <Link
                                                                    href={`/schedules/${schedule.id}/edit`}
                                                                >
                                                                    <Edit className="mr-2 h-4 w-4" />
                                                                    Edit
                                                                </Link>
                                                            </DropdownMenuItem>
                                                        )}
                                                        {schedule.canDelete && (
                                                            <>
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            schedule.id,
                                                                        )
                                                                    }
                                                                    className="text-destructive"
                                                                >
                                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                                    Delete
                                                                </DropdownMenuItem>
                                                            </>
                                                        )}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        {schedules.last_page > 1 && (
                            <div className="mt-4 flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">
                                    Showing {schedules.data.length} of{' '}
                                    {schedules.total} results
                                </p>
                                <div className="flex gap-2">
                                    {schedules.links.map((link, index) => (
                                        <Button
                                            key={index}
                                            variant={
                                                link.active
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            size="sm"
                                            disabled={!link.url}
                                            onClick={() => {
                                                if (link.url) {
                                                    router.visit(link.url);
                                                }
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
