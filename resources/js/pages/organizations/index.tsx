import { Head, Link, router } from "@inertiajs/react";
import { Building2, MapPin, Plus, Trash2, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

type Organization = {
    id: number;
    name: string;
    slug: string;
    organization_type: string;
    city: string | null;
    country: string | null;
    is_active: boolean;
    food_listings_count?: number;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    organizations: {
        data: Organization[];
        current_page: number;
        last_page: number;
        total: number;
        links: PaginationLink[];
    };
};

const typeLabels: Record<string, string> = {
    RESTAURANT: "Restaurant",
    CAFE: "Cafe",
    BAKERY: "Bakery",
    SUPERMARKET: "Supermarket",
    CHARITY: "Charity",
};

export default function OrganizationsIndex({ organizations }: Props) {
    function deleteOrganization(organization: Organization) {
        if (
            window.confirm(
                `Are you sure you want to delete "${organization.name}"?`,
            )
        ) {
            router.delete(`/organizations/${organization.id}`);
        }
    }

    return (
        <>
            <Head title="My Organizations" />

            <div className="space-y-8 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Building2 className="size-4" />
                            Organization management
                        </div>

                        <h1 className="mt-2 text-2xl font-bold tracking-tight">
                            My Organizations
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage the organizations connected to your FoodLoop
                            account.
                        </p>
                    </div>

                    <Button asChild>
                        <Link href="/organizations/create">
                            <Plus className="mr-2 size-4" />
                            Add organization
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Building2 className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total organizations
                                </p>
                                <p className="text-2xl font-bold">
                                    {organizations.total}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
                                <Utensils className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Active organizations
                                </p>
                                <p className="text-2xl font-bold">
                                    {
                                        organizations.data.filter(
                                            (item) => item.is_active,
                                        ).length
                                    }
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
                                    Current page
                                </p>
                                <p className="text-2xl font-bold">
                                    {organizations.current_page} /{" "}
                                    {organizations.last_page}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold">
                            Your organizations
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Select an organization to view or update its
                            information.
                        </p>
                    </div>

                    {organizations.data.length === 0 ? (
                        <Card className="border-dashed">
                            <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
                                <div className="rounded-2xl bg-muted p-4">
                                    <Building2 className="size-8 text-muted-foreground" />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold">
                                    No organizations yet
                                </h3>

                                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                                    Create your first organization to start
                                    sharing surplus food or supporting your
                                    local community.
                                </p>

                                <Button asChild className="mt-6">
                                    <Link href="/organizations/create">
                                        <Plus className="mr-2 size-4" />
                                        Create organization
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {organizations.data.map((organization) => (
                                <Card
                                    key={organization.id}
                                    className="group overflow-hidden transition-shadow hover:shadow-md"
                                >
                                    <CardHeader>
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <Building2 className="size-5" />
                                            </div>

                                            <span
                                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    organization.is_active
                                                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                                        : "bg-muted text-muted-foreground"
                                                }`}
                                            >
                                                {organization.is_active
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </div>

                                        <CardTitle className="pt-2">
                                            {organization.name}
                                        </CardTitle>

                                        <CardDescription>
                                            {typeLabels[
                                                organization.organization_type
                                            ] ?? organization.organization_type}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent>
                                        <div className="space-y-3 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <MapPin className="size-4 shrink-0" />
                                                <span>
                                                    {[
                                                        organization.city,
                                                        organization.country,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(", ") ||
                                                        "Location not provided"}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Utensils className="size-4 shrink-0" />
                                                <span>
                                                    {organization.food_listings_count ??
                                                        0}{" "}
                                                    food listings
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-center gap-2 border-t pt-4">
                                            <Button
                                                asChild
                                                className="flex-1"
                                                size="sm"
                                            >
                                                <Link
                                                    href={`/organizations/${organization.id}`}
                                                >
                                                    View details
                                                </Link>
                                            </Button>

                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="outline"
                                                onClick={() =>
                                                    deleteOrganization(
                                                        organization,
                                                    )
                                                }
                                                aria-label={`Delete ${organization.name}`}
                                                title="Delete organization"
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {organizations.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {organizations.links.map((link, index) => (
                            <Button
                                key={`${index}-${link.label}`}
                                asChild={Boolean(link.url)}
                                variant={link.active ? "default" : "outline"}
                                size="sm"
                                disabled={!link.url}
                            >
                                {link.url ? (
                                    <Link
                                        href={link.url}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ) : (
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                )}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
