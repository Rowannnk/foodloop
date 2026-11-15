import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Building2,
    CalendarDays,
    Mail,
    MapPin,
    Pencil,
    Phone,
    Trash2,
    Utensils,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type Organization = {
    id: number;
    name: string;
    slug: string;
    organization_type: string;
    description: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    city: string | null;
    postal_code: string | null;
    country: string | null;
    is_active: boolean;
    food_listings_count?: number;
    created_at: string;
};

type Props = {
    organization: Organization;
};

const typeLabels: Record<string, string> = {
    RESTAURANT: 'Restaurant',
    CAFE: 'Cafe',
    BAKERY: 'Bakery',
    SUPERMARKET: 'Supermarket',
    CHARITY: 'Charity',
};

export default function ShowOrganization({ organization }: Props) {
    function deleteOrganization() {
        if (
            window.confirm(
                `Are you sure you want to delete "${organization.name}"? This action cannot be undone.`,
            )
        ) {
            router.delete(`/organizations/${organization.id}`);
        }
    }

    const location = [
        organization.address,
        organization.city,
        organization.postal_code,
        organization.country,
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <>
            <Head title={organization.name} />

            <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
                <Button asChild variant="ghost" size="sm">
                    <Link href="/organizations">
                        <ArrowLeft className="mr-2 size-4" />
                        Back to organizations
                    </Link>
                </Button>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Building2 className="size-7" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    {organization.name}
                                </h1>

                                <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                        organization.is_active
                                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                                >
                                    {organization.is_active
                                        ? 'Active'
                                        : 'Inactive'}
                                </span>
                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {typeLabels[organization.organization_type] ??
                                    organization.organization_type}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button asChild>
                            <Link
                                href={`/organizations/${organization.id}/edit`}
                            >
                                <Pencil className="mr-2 size-4" />
                                Edit organization
                            </Link>
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={deleteOrganization}
                            aria-label="Delete organization"
                            title="Delete organization"
                        >
                            <Trash2 className="size-4" />
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Utensils className="size-5" />
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Food listings
                                </p>
                                <p className="text-2xl font-bold">
                                    {organization.food_listings_count ?? 0}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                                <Building2 className="size-5" />
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Organization type
                                </p>
                                <p className="text-lg font-semibold">
                                    {typeLabels[
                                        organization.organization_type
                                    ] ?? organization.organization_type}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-600">
                                <CalendarDays className="size-5" />
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Created
                                </p>
                                <p className="text-lg font-semibold">
                                    {new Date(
                                        organization.created_at,
                                    ).toLocaleDateString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>About organization</CardTitle>
                            <CardDescription>
                                General information about your organization.
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            <p className="text-sm leading-7 text-muted-foreground">
                                {organization.description ||
                                    'No description has been added yet.'}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Contact information</CardTitle>
                            <CardDescription>
                                Organization contact details.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 size-4 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Email
                                    </p>
                                    <p className="text-sm font-medium">
                                        {organization.email || 'Not provided'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="mt-0.5 size-4 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Phone
                                    </p>
                                    <p className="text-sm font-medium">
                                        {organization.phone || 'Not provided'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 size-4 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Address
                                    </p>
                                    <p className="text-sm font-medium">
                                        {location || 'Not provided'}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
