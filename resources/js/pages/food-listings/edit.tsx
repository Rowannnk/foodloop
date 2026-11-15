import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, Pencil } from "lucide-react";

import FoodListingForm from "@/components/food-listings/food-listing-form";
import { Button } from "@/components/ui/button";
import AppLayout from "@/layouts/app-layout";

type Organization = {
    id: number;
    name: string;
};

type FoodCategory = {
    id: number;
    name: string;
};

type FoodListing = {
    id: number;
    organization_id: number;
    food_category_id: number;
    title: string;
    description: string | null;
    quantity: number;
    unit: string;
    prepared_at: string | null;
    expires_at: string | null;
    pickup_starts_at: string;
    pickup_ends_at: string;
    pickup_instructions: string | null;
    organization: Organization;
    food_category: FoodCategory;
};

type Props = {
    foodListing: FoodListing;
    categories: FoodCategory[];
};

export default function EditFoodListing({ foodListing, categories }: Props) {
    return (
        <AppLayout>
            <Head title={`Edit ${foodListing.title}`} />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Pencil className="size-6" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight">
                                Edit Food Listing
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Update the details for {foodListing.title}.
                            </p>
                        </div>
                    </div>

                    <Button variant="outline" asChild>
                        <Link href={`/food-listings/${foodListing.id}`}>
                            <ArrowLeft className="mr-2 size-4" />
                            Back to listing
                        </Link>
                    </Button>
                </div>

                <div className="mx-auto w-full max-w-4xl">
                    <div className="mb-4 rounded-lg border bg-muted/30 px-4 py-3">
                        <p className="text-sm text-muted-foreground">
                            Organization
                        </p>
                        <p className="font-medium">
                            {foodListing.organization.name}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5 shadow-sm md:p-8">
                        <FoodListingForm
                            foodListing={foodListing}
                            categories={categories}
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
