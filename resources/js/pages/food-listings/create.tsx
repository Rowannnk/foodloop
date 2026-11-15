import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, PackagePlus } from "lucide-react";

import FoodListingForm from "@/components/food-listings/food-listing-form";
import { Button } from "@/components/ui/button";
import AppLayout from "@/layouts/app-layout";

type Organization = {
    id: number;
    name: string;
    organization_type?: string;
    city?: string | null;
};

type FoodCategory = {
    id: number;
    name: string;
};

type Props = {
    organizations: Organization[];
    categories: FoodCategory[];
};

export default function CreateFoodListing({
    organizations,
    categories,
}: Props) {
    return (
        <AppLayout>
            <Head title="Create Food Listing" />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <PackagePlus className="size-6" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight">
                                Create Food Listing
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Share your surplus food with local charities and
                                communities.
                            </p>
                        </div>
                    </div>

                    <Button variant="outline" asChild>
                        <Link href="/food-listings">
                            <ArrowLeft className="mr-2 size-4" />
                            Back to listings
                        </Link>
                    </Button>
                </div>

                <div className="mx-auto w-full max-w-4xl">
                    <div className="rounded-xl border bg-card p-5 shadow-sm md:p-8">
                        <FoodListingForm
                            organizations={organizations}
                            categories={categories}
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
