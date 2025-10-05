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
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Doctor {
    id: number;
    user_id: number;
    specialization: string;
    license_number: string;
    user: User;
}

interface EditProps {
    doctor: Doctor;
}

export default function Edit({ doctor }: EditProps) {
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
        {
            title: 'Edit',
            href: `/doctors/${doctor.id}/edit`,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: doctor.user.name,
        email: doctor.user.email,
        specialization: doctor.specialization,
        license_number: doctor.license_number,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/doctors/${doctor.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Doctor - ${doctor.user.name}`} />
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
                                <CardTitle>Edit Doctor</CardTitle>
                                <CardDescription>
                                    Update doctor information
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* User Information Section */}
                            <div>
                                <h3 className="mb-4 text-lg font-medium">
                                    User Information
                                </h3>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">
                                            Name{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            placeholder="e.g., Dr. John Doe"
                                        />
                                        {errors.name && (
                                            <p className="text-sm text-destructive">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">
                                            Email{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            placeholder="e.g., doctor@example.com"
                                        />
                                        {errors.email && (
                                            <p className="text-sm text-destructive">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-6">
                                <h3 className="mb-4 text-lg font-medium">
                                    Doctor Information
                                </h3>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="specialization">
                                            Specialization{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </Label>
                                        <Input
                                            id="specialization"
                                            type="text"
                                            value={data.specialization}
                                            onChange={(e) =>
                                                setData(
                                                    'specialization',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="e.g., Cardiologist, Pediatrician"
                                        />
                                        {errors.specialization && (
                                            <p className="text-sm text-destructive">
                                                {errors.specialization}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="license_number">
                                            License Number{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </Label>
                                        <Input
                                            id="license_number"
                                            type="text"
                                            value={data.license_number}
                                            onChange={(e) =>
                                                setData(
                                                    'license_number',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="e.g., MD-12345"
                                        />
                                        {errors.license_number && (
                                            <p className="text-sm text-destructive">
                                                {errors.license_number}
                                            </p>
                                        )}
                                    </div>
                                </div>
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
                                        : 'Update Doctor'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
