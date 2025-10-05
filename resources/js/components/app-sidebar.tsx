import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem, type SharedData, type User } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    Calendar,
    ClipboardList,
    LayoutGrid,
    Stethoscope,
    Users,
} from 'lucide-react';
import AppLogo from './app-logo';

// Menu items untuk Admin - akses penuh
const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Doctors',
        href: '/doctors',
        icon: Stethoscope,
    },
    {
        title: 'Patients',
        href: '/patients',
        icon: Users,
    },
    {
        title: 'Schedules',
        href: '/schedules',
        icon: Calendar,
    },
    {
        title: 'Consultations',
        href: '/consultations',
        icon: ClipboardList,
    },
];

// Menu items untuk Doctor - hanya dashboard, schedules, dan consultations
const doctorNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Schedules',
        href: '/schedules',
        icon: Calendar,
    },
    {
        title: 'Consultations',
        href: '/consultations',
        icon: ClipboardList,
    },
];

// Menu items untuk Patient - hanya dashboard, schedules, dan consultations
const patientNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Schedules',
        href: '/schedules',
        icon: Calendar,
    },
    {
        title: 'Consultations',
        href: '/consultations',
        icon: ClipboardList,
    },
];

// const footerNavItems: NavItem[] = [
//     {
//         title: 'Repository',
//         href: 'https://github.com/laravel/react-starter-kit',
//         icon: Folder,
//     },
//     {
//         title: 'Documentation',
//         href: 'https://laravel.com/docs/starter-kits#react',
//         icon: BookOpen,
//     },
// ];

// Helper function untuk mendapatkan menu items berdasarkan role
function getNavItemsByRole(role: User['role']): NavItem[] {
    switch (role) {
        case 'admin':
            return adminNavItems;
        case 'doctor':
            return doctorNavItems;
        case 'patient':
            return patientNavItems;
        default:
            return patientNavItems; // fallback ke patient menu
    }
}

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const mainNavItems = getNavItemsByRole(auth.user.role);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter items={footerNavItems} className="mt-auto" /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
