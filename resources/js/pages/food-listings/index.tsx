import { Head, Link, router } from "@inertiajs/react";
import {
    CalendarClock,
    MapPin,
    Package,
    Pencil,
    Plus,
    Trash2,
    Utensils,
} from "lucide-react";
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
    city: string | null;
    country: string | null;
    organization_type: string;
};

type FoodCategory = {
    id: number;
    name: string;
};

type FoodListing = {
    id: number;
    title: string;
    description: string | null;
    quantity: number;
    available_quantity: number;
    unit: string;
    status: string;
    prepared_at: string | null;
    expires_at: string | null;
    pickup_starts_at: string;
    pickup_ends_at: string;
    organization: Organization;
    food_category: FoodCategory;
    reservations_count: number;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    listings: {
        data: FoodListing[];
        current_page: number;
        last_page: number;
        total: number;
        links: PaginationLink[];
    };
    canManage: boolean;
};

function formatDate(date: string | null): string {
    if (!date) {
        return "Not provided";
    }

    return new Date(date).toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function deleteListing(listing: FoodListing) {
    if (window.confirm(`Are you sure you want to delete "${listing.title}"?`)) {
        router.delete(`/food-listings/${listing.id}`);
    }
}

export default function FoodListingsIndex({ listings, canManage }: Props) {
    const availableCount = listings.data.filter(
        (listing) =>
            listing.status === "AVAILABLE" && listing.available_quantity > 0,
    ).length;

    return (
        <>
            <Head title="Food Listings" />

            <div className="space-y-8 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Utensils className="size-4" />
                            Food management
                        </div>

                        <h1 className="mt-2 text-2xl font-bold tracking-tight">
                            Food Listings
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {canManage
                                ? "Manage surplus food listings and track available quantities."
                                : "Discover surplus food shared by local businesses."}
                        </p>
                    </div>

                    {canManage && (
                        <Button asChild>
                            <Link href="/food-listings/create">
                                <Plus className="mr-2 size-4" />
                                Add food listing
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Package className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total listings
                                </p>
                                <p className="text-2xl font-bold">
                                    {listings.total}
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
                                    Available on this page
                                </p>
                                <p className="text-2xl font-bold">
                                    {availableCount}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                                <CalendarClock className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Current page
                                </p>
                                <p className="text-2xl font-bold">
                                    {listings.current_page} /{" "}
                                    {listings.last_page}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold">
                            {canManage
                                ? "Your food listings"
                                : "Available food"}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {canManage
                                ? "Select a listing to view or update its information."
                                : "Choose a listing to see its details and pickup information."}
                        </p>
                    </div>

                    {listings.data.length === 0 ? (
                        <Card className="border-dashed">
                            <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
                                <div className="rounded-2xl bg-muted p-4">
                                    <Package className="size-8 text-muted-foreground" />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold">
                                    No food listings found
                                </h3>

                                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                                    {canManage
                                        ? "You haven't published any food listings yet. Create your first listing to share surplus food with your community."
                                        : "There are currently no available food listings. Please check again later."}
                                </p>

                                {canManage && (
                                    <Button asChild className="mt-6">
                                        <Link href="/food-listings/create">
                                            <Plus className="mr-2 size-4" />
                                            Create food listing
                                        </Link>
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {listings.data.map((listing) => (
                                <Card
                                    key={listing.id}
                                    className="group overflow-hidden transition-shadow hover:shadow-md"
                                >
                                    <CardHeader>
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <Utensils className="size-5" />
                                            </div>

                                            <span
                                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    listing.status ===
                                                        "AVAILABLE" &&
                                                    listing.available_quantity >
                                                        0
                                                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                                        : "bg-muted text-muted-foreground"
                                                }`}
                                            >
                                                {listing.available_quantity > 0
                                                    ? listing.status
                                                    : "SOLD OUT"}
                                            </span>
                                        </div>

                                        <CardTitle className="pt-2">
                                            {listing.title}
                                        </CardTitle>

                                        <CardDescription>
                                            {listing.food_category.name}
                                            {" · "}
                                            {listing.organization.name}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent>
                                        <div className="space-y-3 text-sm text-muted-foreground">
                                            {listing.description && (
                                                <p className="line-clamp-2">
                                                    {listing.description}
                                                </p>
                                            )}

                                            <div className="flex items-center gap-2">
                                                <Package className="size-4 shrink-0" />
                                                <span>
                                                    {listing.available_quantity}{" "}
                                                    available out of{" "}
                                                    {listing.quantity}{" "}
                                                    {listing.unit}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <MapPin className="size-4 shrink-0" />
                                                <span>
                                                    {[
                                                        listing.organization
                                                            .city,
                                                        listing.organization
                                                            .country,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(", ") ||
                                                        "Location not provided"}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <CalendarClock className="size-4 shrink-0" />
                                                <span>
                                                    Pickup ends:{" "}
                                                    {formatDate(
                                                        listing.pickup_ends_at,
                                                    )}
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
                                                    href={`/food-listings/${listing.id}`}
                                                >
                                                    View details
                                                </Link>
                                            </Button>

                                            {canManage && (
                                                <>
                                                    <Button
                                                        asChild
                                                        size="icon"
                                                        variant="outline"
                                                        aria-label={`Edit ${listing.title}`}
                                                        title="Edit listing"
                                                    >
                                                        <Link
                                                            href={`/food-listings/${listing.id}/edit`}
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Link>
                                                    </Button>

                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="outline"
                                                        onClick={() =>
                                                            deleteListing(
                                                                listing,
                                                            )
                                                        }
                                                        aria-label={`Delete ${listing.title}`}
                                                        title="Delete listing"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>

                {listings.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {listings.links.map((link, index) => (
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
