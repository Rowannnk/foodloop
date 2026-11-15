import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
};

type FoodListingFormData = {
    organization_id: string;
    food_category_id: string;
    title: string;
    description: string;
    quantity: string;
    unit: string;
    prepared_at: string;
    expires_at: string;
    pickup_starts_at: string;
    pickup_ends_at: string;
    pickup_instructions: string;
};

type Props = {
    foodListing?: FoodListing;
    organizations?: Organization[];
    categories: FoodCategory[];
};

function formatDateTime(value: string | null | undefined): string {
    if (!value) {
        return "";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function FoodListingForm({
    foodListing,
    organizations = [],
    categories,
}: Props) {
    const isEditing = Boolean(foodListing);

    const form = useForm<FoodListingFormData>({
        organization_id: foodListing ? String(foodListing.organization_id) : "",
        food_category_id: foodListing
            ? String(foodListing.food_category_id)
            : "",
        title: foodListing?.title ?? "",
        description: foodListing?.description ?? "",
        quantity: foodListing ? String(foodListing.quantity) : "",
        unit: foodListing?.unit ?? "pieces",
        prepared_at: formatDateTime(foodListing?.prepared_at),
        expires_at: formatDateTime(foodListing?.expires_at),
        pickup_starts_at: formatDateTime(foodListing?.pickup_starts_at),
        pickup_ends_at: formatDateTime(foodListing?.pickup_ends_at),
        pickup_instructions: foodListing?.pickup_instructions ?? "",
    });

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (foodListing) {
            form.put(`/food-listings/${foodListing.id}`);
            return;
        }

        form.post("/food-listings");
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">
                        Listing information
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Provide the basic information about the surplus food.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    {!isEditing && (
                        <div className="grid gap-2">
                            <Label htmlFor="organization_id">
                                Organization *
                            </Label>

                            <select
                                id="organization_id"
                                value={form.data.organization_id}
                                onChange={(event) =>
                                    form.setData(
                                        "organization_id",
                                        event.target.value,
                                    )
                                }
                                required
                                className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                <option value="" disabled>
                                    Select an organization
                                </option>

                                {organizations.map((organization) => (
                                    <option
                                        key={organization.id}
                                        value={organization.id}
                                    >
                                        {organization.name}
                                        {organization.city
                                            ? ` - ${organization.city}`
                                            : ""}
                                    </option>
                                ))}
                            </select>

                            {form.errors.organization_id && (
                                <p className="text-sm text-destructive">
                                    {form.errors.organization_id}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="grid gap-2">
                        <Label htmlFor="food_category_id">
                            Food category *
                        </Label>

                        <select
                            id="food_category_id"
                            value={form.data.food_category_id}
                            onChange={(event) =>
                                form.setData(
                                    "food_category_id",
                                    event.target.value,
                                )
                            }
                            required
                            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="" disabled>
                                Select a food category
                            </option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        {form.errors.food_category_id && (
                            <p className="text-sm text-destructive">
                                {form.errors.food_category_id}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="title">Food title *</Label>
                        <Input
                            id="title"
                            value={form.data.title}
                            onChange={(event) =>
                                form.setData("title", event.target.value)
                            }
                            placeholder="e.g. Fresh Vegetable Rice Bowls"
                            required
                        />
                        {form.errors.title && (
                            <p className="text-sm text-destructive">
                                {form.errors.title}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="description">Description</Label>
                        <textarea
                            id="description"
                            value={form.data.description}
                            onChange={(event) =>
                                form.setData("description", event.target.value)
                            }
                            placeholder="Describe the food, ingredients or packaging..."
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        />
                        {form.errors.description && (
                            <p className="text-sm text-destructive">
                                {form.errors.description}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <div className="border-t" />

            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">Food quantity</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Enter the total quantity available for this listing.
                        Reserved quantities will be calculated automatically.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="quantity">Total quantity *</Label>
                        <Input
                            id="quantity"
                            type="number"
                            min="1"
                            max="100000"
                            step="1"
                            value={form.data.quantity}
                            onChange={(event) =>
                                form.setData("quantity", event.target.value)
                            }
                            placeholder="e.g. 50"
                            required
                        />
                        {form.errors.quantity && (
                            <p className="text-sm text-destructive">
                                {form.errors.quantity}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="unit">Unit *</Label>
                        <Input
                            id="unit"
                            value={form.data.unit}
                            onChange={(event) =>
                                form.setData("unit", event.target.value)
                            }
                            placeholder="e.g. pieces, portions, kg, boxes"
                            maxLength={30}
                            required
                        />
                        {form.errors.unit && (
                            <p className="text-sm text-destructive">
                                {form.errors.unit}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <div className="border-t" />

            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">Food dates</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Add preparation and expiry information.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="prepared_at">
                            Preparation date and time
                        </Label>
                        <Input
                            id="prepared_at"
                            type="datetime-local"
                            value={form.data.prepared_at}
                            onChange={(event) =>
                                form.setData("prepared_at", event.target.value)
                            }
                        />
                        {form.errors.prepared_at && (
                            <p className="text-sm text-destructive">
                                {form.errors.prepared_at}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="expires_at">
                            Expiry date and time *
                        </Label>
                        <Input
                            id="expires_at"
                            type="datetime-local"
                            value={form.data.expires_at}
                            onChange={(event) =>
                                form.setData("expires_at", event.target.value)
                            }
                            required
                        />
                        {form.errors.expires_at && (
                            <p className="text-sm text-destructive">
                                {form.errors.expires_at}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <div className="border-t" />

            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">Pickup schedule</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Set the time window when recipients can collect the
                        food.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="pickup_starts_at">
                            Pickup starts *
                        </Label>
                        <Input
                            id="pickup_starts_at"
                            type="datetime-local"
                            value={form.data.pickup_starts_at}
                            onChange={(event) =>
                                form.setData(
                                    "pickup_starts_at",
                                    event.target.value,
                                )
                            }
                            required
                        />
                        {form.errors.pickup_starts_at && (
                            <p className="text-sm text-destructive">
                                {form.errors.pickup_starts_at}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="pickup_ends_at">Pickup ends *</Label>
                        <Input
                            id="pickup_ends_at"
                            type="datetime-local"
                            value={form.data.pickup_ends_at}
                            onChange={(event) =>
                                form.setData(
                                    "pickup_ends_at",
                                    event.target.value,
                                )
                            }
                            required
                        />
                        {form.errors.pickup_ends_at && (
                            <p className="text-sm text-destructive">
                                {form.errors.pickup_ends_at}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="pickup_instructions">
                        Pickup instructions
                    </Label>
                    <textarea
                        id="pickup_instructions"
                        value={form.data.pickup_instructions}
                        onChange={(event) =>
                            form.setData(
                                "pickup_instructions",
                                event.target.value,
                            )
                        }
                        placeholder="Tell recipients where and how to collect the food..."
                        rows={3}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    />
                    {form.errors.pickup_instructions && (
                        <p className="text-sm text-destructive">
                            {form.errors.pickup_instructions}
                        </p>
                    )}
                </div>
            </section>

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => window.history.back()}
                    disabled={form.processing}
                >
                    Cancel
                </Button>

                <Button type="submit" disabled={form.processing}>
                    {form.processing
                        ? "Saving..."
                        : isEditing
                          ? "Save changes"
                          : "Publish food listing"}
                </Button>
            </div>
        </form>
    );
}
