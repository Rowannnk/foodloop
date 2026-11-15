import { Head, Link, router } from "@inertiajs/react";
import {
    ArrowLeft,
    CalendarClock,
    CalendarDays,
    Clock,
    MapPin,
    Package,
    Pencil,
    Tag,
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
    organization_type: string;
    description: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    city: string | null;
    country: string | null;
    is_active: boolean;
};

type FoodCategory = {
    id: number;
    name: string;
    is_active: boolean;
};

type FoodListing = {
    id: number;
    organization_id: number;
    food_category_id: number;
    title: string;
    description: string | null;
    quantity: number;
    available_quantity: number;
    unit: string;
    prepared_at: string | null;
    expires_at: string | null;
    pickup_starts_at: string;
    pickup_ends_at: string;
    pickup_instructions: string | null;
    status: string;
    reservations_count?: number;
    created_at: string;
    organization: Organization;
    food_category: FoodCategory;
};

type Props = {
    foodListing: FoodListing;
    canManage: boolean;
};

function formatDate(value: string | null): string {
    if (!value) {
        return "Not provided";
    }

    return new Date(value).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });
}

export default function ShowFoodListing({ foodListing, canManage }: Props) {
    const isAvailable =
        foodListing.status === "AVAILABLE" &&
        foodListing.available_quantity > 0;

    function deleteListing() {
        if (
            window.confirm(
                `Are you sure you want to delete "${foodListing.title}"? This action cannot be undone.`,
            )
        ) {
            router.delete(`/food-listings/${foodListing.id}`);
        }
    }

    const location = [
        foodListing.organization.address,
        foodListing.organization.city,
        foodListing.organization.country,
    ]
        .filter(Boolean)
        .join(", ");

    return (
        <>
            <Head title={foodListing.title} />

            <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
                <Button asChild variant="ghost" size="sm">
                    <Link href="/food-listings">
                        <ArrowLeft className="mr-2 size-4" />
                        Back to food listings
                    </Link>
                </Button>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Utensils className="size-7" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    {foodListing.title}
                                </h1>

                                <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                        isAvailable
                                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                            : "bg-muted text-muted-foreground"
                                    }`}
                                >
                                    {isAvailable ? "Available" : "Sold out"}
                                </span>
                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {foodListing.food_category.name} ·{" "}
                                {foodListing.organization.name}
                            </p>
                        </div>
                    </div>

                    {canManage && (
                        <div className="flex gap-2">
                            <Button asChild>
                                <Link
                                    href={`/food-listings/${foodListing.id}/edit`}
                                >
                                    <Pencil className="mr-2 size-4" />
                                    Edit listing
                                </Link>
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={deleteListing}
                                aria-label="Delete food listing"
                                title="Delete food listing"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Package className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total quantity
                                </p>
                                <p className="text-2xl font-bold">
                                    {foodListing.quantity}{" "}
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {foodListing.unit}
                                    </span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
                                <Package className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Available quantity
                                </p>
                                <p className="text-2xl font-bold">
                                    {foodListing.available_quantity}{" "}
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {foodListing.unit}
                                    </span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 pt-6">
                            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                                <Tag className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Food category
                                </p>
                                <p className="text-lg font-semibold">
                                    {foodListing.food_category.name}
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
                                    Published
                                </p>
                                <p className="text-lg font-semibold">
                                    {new Date(
                                        foodListing.created_at,
                                    ).toLocaleDateString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Food information</CardTitle>
                            <CardDescription>
                                Details about the surplus food being shared.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div>
                                <p className="mb-1 text-xs text-muted-foreground">
                                    Description
                                </p>
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {foodListing.description ||
                                        "No description has been added yet."}
                                </p>
                            </div>

                            <div className="border-t pt-4">
                                <p className="mb-1 text-xs text-muted-foreground">
                                    Preparation date
                                </p>
                                <p className="text-sm font-medium">
                                    {formatDate(foodListing.prepared_at)}
                                </p>
                            </div>

                            <div className="border-t pt-4">
                                <p className="mb-1 text-xs text-muted-foreground">
                                    Expiry date
                                </p>
                                <p className="text-sm font-medium">
                                    {formatDate(foodListing.expires_at)}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Pickup information</CardTitle>
                            <CardDescription>
                                Collection schedule and instructions.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="flex items-start gap-3">
                                <CalendarClock className="mt-0.5 size-4 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Pickup starts
                                    </p>
                                    <p className="text-sm font-medium">
                                        {formatDate(
                                            foodListing.pickup_starts_at,
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="mt-0.5 size-4 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Pickup ends
                                    </p>
                                    <p className="text-sm font-medium">
                                        {formatDate(foodListing.pickup_ends_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="border-t pt-4">
                                <p className="mb-1 text-xs text-muted-foreground">
                                    Pickup instructions
                                </p>
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {foodListing.pickup_instructions ||
                                        "No special pickup instructions."}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Donor organization</CardTitle>
                        <CardDescription>
                            Contact and location details for food collection.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <p className="mb-1 text-xs text-muted-foreground">
                                Organization
                            </p>
                            <p className="font-semibold">
                                {foodListing.organization.name}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {foodListing.organization.organization_type}
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <MapPin className="mt-0.5 size-4 text-muted-foreground" />
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Address
                                </p>
                                <p className="text-sm font-medium">
                                    {location || "Not provided"}
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-muted-foreground">
                                Email
                            </p>
                            <p className="text-sm font-medium">
                                {foodListing.organization.email ||
                                    "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-muted-foreground">
                                Phone
                            </p>
                            <p className="text-sm font-medium">
                                {foodListing.organization.phone ||
                                    "Not provided"}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
