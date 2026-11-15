<?php

namespace App\Http\Controllers;


use App\Http\Requests\StoreOrganizationRequest;
use App\Http\Requests\UpdateOrganizationRequest;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OrganizationController extends Controller
{
    private const DONOR_TYPES = [
        'RESTAURANT',
        'CAFE',
        'BAKERY',
        'SUPERMARKET',
    ];

    private const ORGANIZATION_TYPES = [
        ...self::DONOR_TYPES,
        'CHARITY',
    ];

    public function index(Request $request): Response
    {
        $user = $request->user();

        $organizations = $user->isAdmin()
            ? Organization::query()
            : $user->organizations();

        $organizations = $organizations
            ->with(['user:id,name,email,role'])
            ->withCount('foodListings')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('organizations/index', [
            'organizations' => $organizations,
        ]);
    }

    public function create(Request $request): Response
    {
        $user = $request->user();

        $owners = $user->isAdmin()
            ? User::query()
                ->whereIn('role', ['DONOR', 'RECIPIENT'])
                ->orderBy('name')
                ->get(['id', 'name', 'email', 'role'])
            : [];

        $organizationTypes = match ($user->role) {
            'ADMIN' => self::ORGANIZATION_TYPES,
            'DONOR' => self::DONOR_TYPES,
            default => ['CHARITY'],
        };

        return Inertia::render('organizations/create', [
            'organizationTypes' => $organizationTypes,
            'owners' => $owners,
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    public function store(StoreOrganizationRequest $request): RedirectResponse
    {
        $data = $request->validated();

        $data['slug'] = $this->generateUniqueSlug($data['name']);
        $data['is_active'] = $data['is_active'] ?? true;

        if ($request->user()->isAdmin()) {
            $ownerId = $data['owner_id'];
            unset($data['owner_id']);

            Organization::query()->create([
                ...$data,
                'user_id' => $ownerId,
            ]);
        } else {
            $request->user()->organizations()->create($data);
        }

        return to_route('organizations.index')
            ->with('success', 'Organization created successfully.');
    }

    public function show(Request $request, Organization $organization): Response
    {
        $organization = $this->findAccessibleOrganization($request, $organization);

        $organization
            ->load(['user:id,name,email,role'])
            ->loadCount('foodListings');

        return Inertia::render('organizations/show', [
            'organization' => $organization,
        ]);
    }

    public function edit(Request $request, Organization $organization): Response
    {
        $organization = $this->findAccessibleOrganization($request, $organization);

        $organizationTypes = match ($request->user()->role) {
            'ADMIN' => self::ORGANIZATION_TYPES,
            'DONOR' => self::DONOR_TYPES,
            default => ['CHARITY'],
        };

        return Inertia::render('organizations/edit', [
            'organization' => $organization,
            'organizationTypes' => $organizationTypes,
        ]);
    }

    public function update(
        UpdateOrganizationRequest $request,
        Organization $organization
    ): RedirectResponse {
        $organization = $this->findAccessibleOrganization($request, $organization);
        $data = $request->validated();

        if ($organization->name !== $data['name']) {
            $data['slug'] = $this->generateUniqueSlug(
                $data['name'],
                $organization->id
            );
        }

        $organization->update($data);

        return to_route('organizations.show', $organization)
            ->with('success', 'Organization updated successfully.');
    }

    public function destroy(
        Request $request,
        Organization $organization
    ): RedirectResponse {
        $organization = $this->findAccessibleOrganization($request, $organization);

        if ($organization->foodListings()->exists()) {
            return back()->withErrors([
                'organization' => 'This organization cannot be deleted because it has food listings.',
            ]);
        }

        $organization->delete();

        return to_route('organizations.index')
            ->with('success', 'Organization deleted successfully.');
    }

    private function findAccessibleOrganization(
        Request $request,
        Organization $organization
    ): Organization {
        $user = $request->user();

        if ($user->isAdmin()) {
            return $organization;
        }

        return $user->organizations()->findOrFail($organization->id);
    }

    private function generateUniqueSlug(
        string $name,
        ?int $ignoreId = null
    ): string {
        $baseSlug = Str::slug($name) ?: 'organization';
        $slug = $baseSlug;
        $counter = 2;

        while (
            Organization::query()
                ->where('slug', $slug)
                ->when(
                    $ignoreId !== null,
                    fn ($query) => $query->where('id', '!=', $ignoreId)
                )
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}
