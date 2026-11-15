import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Organization = {
    id: number;
    name: string;
    organization_type: string;
    description: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    city: string | null;
    postal_code: string | null;
    country: string | null;
    is_active: boolean;
};

type Owner = {
    id: number;
    name: string;
    email: string;
    role: 'DONOR' | 'RECIPIENT';
};

type OrganizationFormData = {
    name: string;
    organization_type: string;
    owner_id: string;
    description: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
    country: string;
    is_active: boolean;
};

type Props = {
    organization?: Organization;
    organizationTypes: string[];
    owners?: Owner[];
    isAdmin?: boolean;
};

const typeLabels: Record<string, string> = {
    RESTAURANT: 'Restaurant',
    CAFE: 'Cafe',
    BAKERY: 'Bakery',
    SUPERMARKET: 'Supermarket',
    CHARITY: 'Charity',
};

export default function OrganizationForm({
    organization,
    organizationTypes,
    owners = [],
    isAdmin = false,
}: Props) {
    const isEditing = Boolean(organization);

    const form = useForm<OrganizationFormData>({
        name: organization?.name ?? '',
        organization_type: organization?.organization_type ?? '',
        owner_id: '',
        description: organization?.description ?? '',
        email: organization?.email ?? '',
        phone: organization?.phone ?? '',
        address: organization?.address ?? '',
        city: organization?.city ?? '',
        postal_code: organization?.postal_code ?? '',
        country: organization?.country ?? '',
        is_active: organization?.is_active ?? true,
    });

    const expectedOwnerRole =
        form.data.organization_type === 'CHARITY' ? 'RECIPIENT' : 'DONOR';

    const availableOwners = owners.filter(
        (owner) => owner.role === expectedOwnerRole,
    );

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (organization) {
            form.put(`/organizations/${organization.id}`);
            return;
        }

        form.post('/organizations');
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">
                        Basic information
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Enter the name and type of your organization.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Organization name *</Label>
                        <Input
                            id="name"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            placeholder="e.g. Fresh Corner Restaurant"
                            required
                        />
                        {form.errors.name && (
                            <p className="text-sm text-destructive">
                                {form.errors.name}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="organization_type">
                            Organization type *
                        </Label>
                        <select
                            id="organization_type"
                            value={form.data.organization_type}
                            onChange={(event) => {
                                form.setData((data) => ({
                                    ...data,
                                    organization_type: event.target.value,
                                    owner_id: '',
                                }));
                            }}
                            required
                            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="" disabled>
                                Select organization type
                            </option>
                            {organizationTypes.map((type) => (
                                <option key={type} value={type}>
                                    {typeLabels[type] ?? type}
                                </option>
                            ))}
                        </select>
                        {form.errors.organization_type && (
                            <p className="text-sm text-destructive">
                                {form.errors.organization_type}
                            </p>
                        )}
                    </div>
                </div>

                {isAdmin && !isEditing && (
                    <div className="grid gap-2">
                        <Label htmlFor="owner_id">Organization owner *</Label>
                        <select
                            id="owner_id"
                            value={form.data.owner_id}
                            onChange={(event) =>
                                form.setData('owner_id', event.target.value)
                            }
                            required
                            disabled={!form.data.organization_type}
                            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <option value="">
                                {!form.data.organization_type
                                    ? 'Select organization type first'
                                    : 'Select an owner'}
                            </option>
                            {availableOwners.map((owner) => (
                                <option key={owner.id} value={owner.id}>
                                    {owner.name} ({owner.email})
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-muted-foreground">
                            {expectedOwnerRole === 'DONOR'
                                ? 'Only donor accounts can own restaurants, cafes, bakeries and supermarkets.'
                                : 'Only recipient accounts can own charity organizations.'}
                        </p>
                        {availableOwners.length === 0 &&
                            form.data.organization_type && (
                                <p className="text-sm text-destructive">
                                    No accounts with the required role are
                                    available. Create that account first.
                                </p>
                            )}
                        {form.errors.owner_id && (
                            <p className="text-sm text-destructive">
                                {form.errors.owner_id}
                            </p>
                        )}
                    </div>
                )}

                <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <textarea
                        id="description"
                        value={form.data.description}
                        onChange={(event) =>
                            form.setData('description', event.target.value)
                        }
                        placeholder="Tell people about your organization..."
                        rows={4}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    />
                    {form.errors.description && (
                        <p className="text-sm text-destructive">
                            {form.errors.description}
                        </p>
                    )}
                </div>
            </section>

            <div className="border-t" />

            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">
                        Contact information
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        How people can contact and find your organization.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            value={form.data.email}
                            onChange={(event) =>
                                form.setData('email', event.target.value)
                            }
                            placeholder="contact@example.com"
                        />
                        {form.errors.email && (
                            <p className="text-sm text-destructive">
                                {form.errors.email}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="phone">Phone number</Label>
                        <Input
                            id="phone"
                            value={form.data.phone}
                            onChange={(event) =>
                                form.setData('phone', event.target.value)
                            }
                            placeholder="+34 600 000 000"
                        />
                        {form.errors.phone && (
                            <p className="text-sm text-destructive">
                                {form.errors.phone}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <div className="border-t" />

            <section className="space-y-5">
                <div>
                    <h2 className="text-base font-semibold">
                        Organization address
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Add the location where your organization operates.
                    </p>
                </div>

                <div className="grid gap-5">
                    <div className="grid gap-2">
                        <Label htmlFor="address">Street address</Label>
                        <Input
                            id="address"
                            value={form.data.address}
                            onChange={(event) =>
                                form.setData('address', event.target.value)
                            }
                            placeholder="Street and building number"
                        />
                        {form.errors.address && (
                            <p className="text-sm text-destructive">
                                {form.errors.address}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        <div className="grid gap-2">
                            <Label htmlFor="city">City</Label>
                            <Input
                                id="city"
                                value={form.data.city}
                                onChange={(event) =>
                                    form.setData('city', event.target.value)
                                }
                                placeholder="Barcelona"
                            />
                            {form.errors.city && (
                                <p className="text-sm text-destructive">
                                    {form.errors.city}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="postal_code">Postal code</Label>
                            <Input
                                id="postal_code"
                                value={form.data.postal_code}
                                onChange={(event) =>
                                    form.setData(
                                        'postal_code',
                                        event.target.value,
                                    )
                                }
                                placeholder="08001"
                            />
                            {form.errors.postal_code && (
                                <p className="text-sm text-destructive">
                                    {form.errors.postal_code}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="country">Country</Label>
                            <Input
                                id="country"
                                value={form.data.country}
                                onChange={(event) =>
                                    form.setData('country', event.target.value)
                                }
                                placeholder="Spain"
                            />
                            {form.errors.country && (
                                <p className="text-sm text-destructive">
                                    {form.errors.country}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {isEditing && (
                <>
                    <div className="border-t" />

                    <section className="space-y-3">
                        <h2 className="text-base font-semibold">
                            Organization status
                        </h2>

                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={form.data.is_active}
                                onChange={(event) =>
                                    form.setData(
                                        'is_active',
                                        event.target.checked,
                                    )
                                }
                                className="size-4 rounded border-input accent-primary"
                            />
                            <span className="text-sm">
                                Organization is active
                            </span>
                        </label>
                        {form.errors.is_active && (
                            <p className="text-sm text-destructive">
                                {form.errors.is_active}
                            </p>
                        )}
                    </section>
                </>
            )}

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => window.history.back()}
                    disabled={form.processing}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    disabled={
                        form.processing ||
                        (isAdmin &&
                            !isEditing &&
                            (!form.data.owner_id ||
                                availableOwners.length === 0))
                    }
                >
                    {form.processing
                        ? 'Saving...'
                        : isEditing
                          ? 'Save changes'
                          : 'Create organization'}
                </Button>
            </div>
        </form>
    );
}
