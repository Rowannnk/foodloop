import { Link, usePage } from "@inertiajs/react";
import {
    BookOpen,
    Building2,
    FolderGit2,
    LayoutGrid,
    Utensils,
} from "lucide-react";
import AppLogo from "@/components/app-logo";
import { NavFooter } from "@/components/nav-footer";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import type { NavItem } from "@/types";

type UserWithRole = {
    role?: string;
};

const footerNavItems: NavItem[] = [
    {
        title: "Repository",
        href: "https://github.com/Rowannnk/foodloop",
        icon: FolderGit2,
    },
    {
        title: "Documentation",
        href: "https://laravel.com/docs",
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const page = usePage();
    const user = page.props.auth.user as UserWithRole | null;
    const role = user?.role;

    const mainNavItems: NavItem[] = [
        {
            title: "Dashboard",
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: "Organizations",
            href: "/organizations",
            icon: Building2,
        },
        {
            title: "Food Listings",
            href: "/food-listings",
            icon: Utensils,
        },
    ];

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
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
