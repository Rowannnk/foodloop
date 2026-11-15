import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, Building2 } from "lucide-react";
import OrganizationForm from "@/components/organizations/organization-form";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

type Owner = {
    id: number;
    name: string;
    email: string;
    role: "DONOR" | "RECIPIENT";
};

type Props = {
    organizationTypes: string[];
    owners: Owner[];
    isAdmin: boolean;
};

export default function CreateOrganization({
    organizationTypes,
    owners,
    isAdmin,
}: Props) {
    return (
        <>
            <Head title="Create Organization" />

            <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
                <Button asChild variant="ghost" size="sm">
                    <Link href="/organizations">
                        <ArrowLeft className="mr-2 size-4" />
                        Back to organizations
                    </Link>
                </Button>

                <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="size-4" />
                        Organization management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight">
                        Create an organization
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {isAdmin
                            ? "Create an organization and assign it to the correct account."
                            : "Add your organization to FoodLoop."}
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Organization details</CardTitle>
                        <CardDescription>
                            Fields marked with * are required.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <OrganizationForm
                            organizationTypes={organizationTypes}
                            owners={owners}
                            isAdmin={isAdmin}
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
