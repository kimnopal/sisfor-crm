import { Button } from '@/components/ui/button';
import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    Calendar,
    CalendarCheck,
    CheckCircle2,
    Clock,
    Shield,
    Stethoscope,
    Users,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const features = [
        {
            icon: Calendar,
            title: 'Easy Scheduling',
            description:
                'Browse available doctor schedules and book appointments with just a few clicks.',
        },
        {
            icon: Stethoscope,
            title: 'Expert Doctors',
            description:
                'Access to qualified medical professionals across various specializations.',
        },
        {
            icon: CalendarCheck,
            title: 'Manage Consultations',
            description:
                'Track your appointments, view history, and manage upcoming consultations effortlessly.',
        },
        {
            icon: Clock,
            title: 'Real-time Updates',
            description:
                'Get instant notifications about your appointments and schedule changes.',
        },
        {
            icon: Shield,
            title: 'Secure & Private',
            description:
                'Your medical information is protected with industry-standard security measures.',
        },
        {
            icon: Activity,
            title: 'Health Tracking',
            description:
                'Keep track of your consultation history and health progress over time.',
        },
    ];

    const benefits = [
        'Book appointments 24/7',
        'No waiting in long queues',
        'Access medical records anytime',
        'Consultation history tracking',
        'Multiple doctor specializations',
        'Secure and confidential',
    ];

    return (
        <>
            <Head title="Welcome to HealthCare CRM" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                <nav className="border-b bg-white/80 backdrop-blur-md dark:bg-gray-900/80">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                                    <Stethoscope className="h-6 w-6 text-white" />
                                </div>
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
                                    HealthCare CRM
                                </span>
                            </div>
                            <div className="flex items-center gap-4">
                                {auth.user ? (
                                    <Button asChild>
                                        <Link href={dashboard()}>
                                            Go to Dashboard
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button asChild variant="ghost">
                                            <Link href={login()}>Log in</Link>
                                        </Button>
                                        <Button asChild>
                                            <Link href={register()}>
                                                Get Started
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>
                <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
                            <div className="flex flex-col justify-center">
                                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                                    <Activity className="h-4 w-4" />
                                    Healthcare Management System
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
                                    Your Health,{' '}
                                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        Simplified
                                    </span>
                                </h1>
                                <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
                                    Book appointments with top doctors, manage
                                    your consultations, and track your health
                                    journey—all in one place.
                                </p>
                                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                    {!auth.user ? (
                                        <>
                                            <Button asChild size="lg">
                                                <Link href={register()}>
                                                    Get Started Free
                                                    <ArrowRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="lg"
                                            >
                                                <Link href={login()}>
                                                    Sign In
                                                </Link>
                                            </Button>
                                        </>
                                    ) : (
                                        <Button asChild size="lg">
                                            <Link href={dashboard()}>
                                                Go to Dashboard
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 blur-3xl"></div>
                                <div className="relative grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-4">
                                        <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                                                    <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div>
                                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                        500+
                                                    </p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        Active Patients
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                                                    <Stethoscope className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                                </div>
                                                <div>
                                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                        50+
                                                    </p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        Expert Doctors
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4 sm:mt-8">
                                        <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                                                    <CalendarCheck className="h-6 w-6 text-green-600 dark:text-green-400" />
                                                </div>
                                                <div>
                                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                        2000+
                                                    </p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        Consultations
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-6 shadow-lg">
                                            <p className="text-sm font-medium text-white/90">
                                                ⭐️ 4.9/5.0 Rating
                                            </p>
                                            <p className="mt-1 text-xl font-bold text-white">
                                                Excellent Service
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="bg-white py-20 dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                Everything You Need for
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    {' '}
                                    Better Healthcare
                                </span>
                            </h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                                Comprehensive tools to manage your health
                                appointments efficiently
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-blue-500 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500"
                                >
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                    Why Choose{' '}
                                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        HealthCare CRM?
                                    </span>
                                </h2>
                                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                                    Experience the future of healthcare
                                    management with our comprehensive platform
                                    designed for modern patients and healthcare
                                    providers.
                                </p>

                                <div className="mt-8 grid gap-4">
                                    {benefits.map((benefit, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3"
                                        >
                                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-500" />
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {benefit}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {!auth.user && (
                                    <div className="mt-8">
                                        <Button asChild size="lg">
                                            <Link href={register()}>
                                                Start Your Journey Today
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-8 dark:from-gray-800 dark:to-gray-700">
                                <div className="space-y-6">
                                    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            For Patients
                                        </h4>
                                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                            Easy appointment booking,
                                            consultation tracking, and access to
                                            your complete health history.
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            For Doctors
                                        </h4>
                                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                            Manage your schedule, view patient
                                            consultations, and provide better
                                            care with organized information.
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            For Administrators
                                        </h4>
                                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                            Complete system oversight,
                                            analytics, and management tools to
                                            run healthcare operations
                                            efficiently.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-white sm:text-4xl">
                                Ready to Get Started?
                            </h2>
                            <p className="mt-4 text-lg text-blue-100">
                                Join thousands of patients managing their health
                                with ease
                            </p>
                            {!auth.user && (
                                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="secondary"
                                    >
                                        <Link href={register()}>
                                            Create Free Account
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="border-white text-white hover:bg-white/10"
                                    >
                                        <Link
                                            href={login()}
                                            className="bg-transparent"
                                        >
                                            Sign In
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                                <Stethoscope className="h-5 w-5 text-white" />
                            </div>
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-lg font-bold text-transparent">
                                HealthCare CRM
                            </span>
                        </div>
                        <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                            © 2025 HealthCare CRM. All rights reserved. Your
                            health, our priority.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
