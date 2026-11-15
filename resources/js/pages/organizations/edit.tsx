import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Building2 } from 'lucide-react';
import OrganizationForm from '@/components/organizations/organization-form';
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

type Props = {
    organization: Organization;
    organizationTypes: string[];
};

export default function EditOrganization({
    organization,
    organizationTypes,
}: Props) {
    return (
        <>
            <Head title={`Edit ${organization.name}`} />

            <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
                <Button asChild variant="ghost" size="sm">
                    <Link href={`/organizations/${organization.id}`}>
                        <ArrowLeft className="mr-2 size-4" />
                        Back to organization
                    </Link>
                </Button>

                <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="size-4" />
                        Organization management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight">
                        Edit organization
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update the information for {organization.name}.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Organization details</CardTitle>
                        <CardDescription>
                            Update your organization's information below.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <OrganizationForm
                            organization={organization}
                            organizationTypes={organizationTypes}
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
