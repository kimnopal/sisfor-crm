import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';
import {
    ArrowLeft,
    Calendar,
    Clock,
    Edit,
    FileText,
    MessageSquare,
    Send,
    Stethoscope,
    User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Patient {
    id: number;
    user: User;
    medical_record_number: string;
    birth_date: string;
    address: string;
}

interface Doctor {
    id: number;
    user: User;
    specialization: string;
    license_number: string;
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

interface ChatMessage {
    id: number;
    sender_id: number;
    sender_name: string;
    sender_type: 'doctor' | 'patient';
    message: string;
    timestamp: string;
    is_read: boolean;
}

interface ShowProps {
    consultation: Consultation;
    messages: ChatMessage[];
    canEdit: boolean;
    canDelete: boolean;
}

export default function Show({
    consultation,
    messages: initialMessages,
    canEdit,
}: ShowProps) {
    const [messages, setMessages] = useState<ChatMessage[]>(
        initialMessages || [],
    );
    const [newMessage, setNewMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async () => {
        if (newMessage.trim() && !isSending) {
            setIsSending(true);
            const messageText = newMessage;
            setNewMessage('');

            try {
                const response = await axios.post(
                    `/consultations/${consultation.id}/messages`,
                    { message: messageText },
                );

                setMessages([...messages, response.data]);
            } catch (error) {
                console.error('Failed to send message:', error);
                setNewMessage(messageText); // Restore message on error
                alert('Failed to send message. Please try again.');
            } finally {
                setIsSending(false);
            }
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const formatMessageTime = (timestamp: string) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Consultations',
            href: '/consultations',
        },
        {
            title: `${consultation.patient.user.name} - ${consultation.doctor.user.name}`,
            href: `/consultations/${consultation.id}`,
        },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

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
            <Head title={`Consultation - ${consultation.patient.user.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/consultations">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold">
                                Consultation Details
                            </h1>
                            <p className="text-muted-foreground">
                                {consultation.patient.user.name} with{' '}
                                {consultation.doctor.user.name}
                            </p>
                        </div>
                    </div>
                    {canEdit && (
                        <Button asChild>
                            <Link
                                href={`/consultations/${consultation.id}/edit`}
                            >
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Consultation
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Patient Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Name
                                </p>
                                <p className="font-medium">
                                    <Link
                                        href={`/patients/${consultation.patient.id}`}
                                        className="text-primary hover:underline"
                                    >
                                        {consultation.patient.user.name}
                                    </Link>
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Email
                                </p>
                                <p className="font-medium">
                                    {consultation.patient.user.email}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Medical Record Number
                                </p>
                                <p className="font-medium">
                                    {consultation.patient.medical_record_number}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Birth Date
                                </p>
                                <p className="font-medium">
                                    {formatDate(
                                        consultation.patient.birth_date,
                                    )}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Address
                                </p>
                                <p className="font-medium">
                                    {consultation.patient.address}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Stethoscope className="h-5 w-5" />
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
                                        href={`/doctors/${consultation.doctor.id}`}
                                        className="text-primary hover:underline"
                                    >
                                        {consultation.doctor.user.name}
                                    </Link>
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Email
                                </p>
                                <p className="font-medium">
                                    {consultation.doctor.user.email}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Specialization
                                </p>
                                <p className="font-medium">
                                    {consultation.doctor.specialization}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    License Number
                                </p>
                                <p className="font-medium">
                                    {consultation.doctor.license_number}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Consultation Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Booking Date
                                </p>
                                <p className="font-medium">
                                    {formatDateTime(consultation.booking_date)}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Status
                                </p>
                                <div className="mt-1">
                                    {getStatusBadge(consultation.status)}
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Created At
                                </p>
                                <p className="font-medium">
                                    {formatDateTime(consultation.created_at)}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Schedule Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Schedule Date
                                </p>
                                <p className="font-medium">
                                    <Link
                                        href={`/schedules/${consultation.schedule.id}`}
                                        className="text-primary hover:underline"
                                    >
                                        {formatDate(consultation.schedule.date)}
                                    </Link>
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Start Time
                                    </p>
                                    <p className="font-medium">
                                        {formatTime(
                                            consultation.schedule.start_time,
                                        )}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        End Time
                                    </p>
                                    <p className="font-medium">
                                        {formatTime(
                                            consultation.schedule.end_time,
                                        )}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Schedule Status
                                </p>
                                <p className="font-medium">
                                    {consultation.schedule.status
                                        .charAt(0)
                                        .toUpperCase() +
                                        consultation.schedule.status.slice(1)}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Consultation Notes
                        </CardTitle>
                        <CardDescription>
                            Diagnosis, treatment, and other observations
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {consultation.consultation_notes ? (
                            <div className="rounded-md border bg-muted/50 p-4 whitespace-pre-wrap">
                                {consultation.consultation_notes}
                            </div>
                        ) : (
                            <p className="text-center text-muted-foreground">
                                No consultation notes available.
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Online Consultation Chat */}
                <Card className="overflow-hidden">
                    <CardHeader className="border-b">
                        <div className="flex items-center justify-between pb-4">
                            <div>
                                <CardTitle className="flex items-center gap-2">
                                    <MessageSquare className="h-5 w-5" />
                                    Consultation Messages
                                </CardTitle>
                                <CardDescription>
                                    Chat with {consultation.doctor.user.name}
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {/* Chat Messages Area */}
                        <div className="flex h-[500px] flex-col">
                            <div className="flex-1 space-y-4 overflow-y-auto p-4">
                                {messages.length === 0 ? (
                                    <div className="flex h-full items-center justify-center">
                                        <p className="text-center text-muted-foreground">
                                            No messages yet. Start the
                                            conversation!
                                        </p>
                                    </div>
                                ) : (
                                    messages.map((msg) => {
                                        const isDoctor =
                                            msg.sender_type === 'doctor';
                                        return (
                                            <div
                                                key={msg.id}
                                                className={`flex gap-3 ${
                                                    isDoctor
                                                        ? 'flex-row'
                                                        : 'flex-row-reverse'
                                                }`}
                                            >
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage
                                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(msg.sender_name)}&background=random`}
                                                    />
                                                    <AvatarFallback>
                                                        {getInitials(
                                                            msg.sender_name,
                                                        )}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div
                                                    className={`flex max-w-[70%] flex-col ${
                                                        isDoctor
                                                            ? 'items-start'
                                                            : 'items-end'
                                                    }`}
                                                >
                                                    <div className="mb-1 flex items-center gap-2">
                                                        <span className="text-xs font-medium">
                                                            {msg.sender_name}
                                                        </span>
                                                        <span className="text-xs text-muted-foreground">
                                                            {formatMessageTime(
                                                                msg.timestamp,
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className={`rounded-lg px-4 py-2 ${
                                                            isDoctor
                                                                ? 'bg-muted'
                                                                : 'bg-primary text-primary-foreground'
                                                        }`}
                                                    >
                                                        <p className="text-sm">
                                                            {msg.message}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            <Separator />

                            {/* Chat Input Area */}
                            <div className="bg-muted/50 p-4">
                                <div className="flex items-center gap-2">
                                    <Input
                                        placeholder="Type your message..."
                                        value={newMessage}
                                        onChange={(e) =>
                                            setNewMessage(e.target.value)
                                        }
                                        onKeyPress={handleKeyPress}
                                        disabled={isSending}
                                        className="flex-1"
                                    />
                                    <Button
                                        onClick={handleSendMessage}
                                        disabled={
                                            !newMessage.trim() || isSending
                                        }
                                        size="icon"
                                    >
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
