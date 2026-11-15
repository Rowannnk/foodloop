<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreFoodListingRequest;
use App\Http\Requests\UpdateFoodListingRequest;
use App\Models\FoodCategory;
use App\Models\FoodListing;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class FoodListingController extends Controller
{
    private const DONOR_TYPES = [
        'RESTAURANT',
        'CAFE',
        'BAKERY',
        'SUPERMARKET',
    ];

    /**
     * Display food listings.
     */
    public function index(): Response
    {
        /** @var User $user */
        $user = Auth::user();

        $query = FoodListing::query()
            ->with([
                'organization:id,name,city,country,organization_type',
                'foodCategory:id,name',
            ])
            ->withCount('reservations')
            ->latest();

        if ($user->isAdmin()) {
        } elseif ($user->isDonor()) {
            $query->whereHas('organization', function ($organizationQuery) use ($user) {
                $organizationQuery->where('user_id', $user->id);
            });
        } else {
            $query
                ->where('status', 'AVAILABLE')
                ->where('available_quantity', '>', 0)
                ->where('pickup_ends_at', '>', now())
                ->where('expires_at', '>', now())
                ->whereHas('organization', function ($organizationQuery) {
                    $organizationQuery->where('is_active', true);
                })
                ->whereHas('foodCategory', function ($categoryQuery) {
                    $categoryQuery->where('is_active', true);
                });
        }

        return Inertia::render('food-listings/index', [
            'listings' => $query->paginate(12)->withQueryString(),
            'canManage' => $user->isAdmin() || $user->isDonor(),
        ]);
    }

    /**
     * Show the form for creating a food listing.
     */
    public function create(): Response
    {
        $user = Auth::user();

        if (! $user instanceof User) {
            abort(401);
        }

        abort_unless(
            $user->isAdmin() || $user->isDonor(),
            403
        );

        $organizations = Organization::query()
            ->where('is_active', true)
            ->whereIn('organization_type', self::DONOR_TYPES)
            ->when(! $user->isAdmin(), function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'organization_type',
                'city',
            ]);

        return Inertia::render('food-listings/create', [
            'organizations' => $organizations,
            'categories' => FoodCategory::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    /**
     * Store a new food listing.
     */
    public function store(StoreFoodListingRequest $request): RedirectResponse
    {
        $data = $request->validated();

        /** @var Organization $organization */
        $organization = Organization::query()->findOrFail(
            (int) $data['organization_id']
        );

        $organization->foodListings()->create([
            ...$data,
            'available_quantity' => $data['quantity'],
            'status' => 'AVAILABLE',
        ]);

        return redirect()
            ->route('food-listings.index')
            ->with('success', 'Food listing created successfully.');
    }

    /**
     * Display a food listing.
     */
    public function show(FoodListing $foodListing): Response
    {
        $user = Auth::user();

        if (! $user instanceof User) {
            abort(401);
        }

        $foodListing->load([
            'organization:id,name,organization_type,description,email,phone,address,city,country,is_active',
            'foodCategory:id,name,is_active',
        ]);

        if ($user->isAdmin()) {
        } elseif ($user->isDonor()) {
            $this->ensureListingOwnership($foodListing);
        } else {
            abort_unless(
                $foodListing->status === 'AVAILABLE'
                && $foodListing->available_quantity > 0
                && $foodListing->pickup_ends_at->isFuture()
                && $foodListing->expires_at?->isFuture()
                && $foodListing->organization->is_active
                && $foodListing->foodCategory->is_active,
                404
            );
        }

        return Inertia::render('food-listings/show', [
            'foodListing' => $foodListing,
            'canManage' => $user->isAdmin() || $user->isDonor(),
        ]);
    }

    /**
     * Show the form for editing a food listing.
     */
    public function edit(FoodListing $foodListing): Response
    {
        $this->ensureListingManagementAccess($foodListing);

        return Inertia::render('food-listings/edit', [
            'foodListing' => $foodListing->load([
                'organization:id,name',
                'foodCategory:id,name',
            ]),
            'categories' => FoodCategory::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    /**
     * Update a food listing without changing reserved quantities.
     */
    public function update(
        UpdateFoodListingRequest $request,
        FoodListing $foodListing
    ): RedirectResponse {
        $data = $request->validated();

        DB::transaction(function () use ($foodListing, $data) {
            $listing = FoodListing::query()
                ->lockForUpdate()
                ->findOrFail($foodListing->id);

            $reservedQuantity = $listing->reservations()
                ->where('status', '!=', 'CANCELLED')
                ->sum('quantity');

            if ($data['quantity'] < $reservedQuantity) {
                throw ValidationException::withMessages([
                    'quantity' => "The total quantity cannot be less than the {$reservedQuantity} units already reserved.",
                ]);
            }

            $availableQuantity = $data['quantity'] - $reservedQuantity;

            $listing->update([
                ...$data,
                'available_quantity' => $availableQuantity,
                'status' => $availableQuantity > 0
                    ? 'AVAILABLE'
                    : 'SOLD_OUT',
            ]);
        });

        return redirect()
            ->route('food-listings.show', $foodListing)
            ->with('success', 'Food listing updated successfully.');
    }

    /**
     * Delete a food listing if it has no reservations.
     */
    public function destroy(FoodListing $foodListing): RedirectResponse
    {
        $this->ensureListingManagementAccess($foodListing);

        if ($foodListing->reservations()->exists()) {
            return back()->with(
                'error',
                'This listing cannot be deleted because it has reservations.'
            );
        }

        $foodListing->delete();

        return redirect()
            ->route('food-listings.index')
            ->with('success', 'Food listing deleted successfully.');
    }

    /**
     * Ensure the current donor owns the listing.
     */
    private function ensureListingOwnership(FoodListing $foodListing): void
    {
        $user = Auth::user();

        abort_unless(
            $foodListing->organization()
                ->where('user_id', $user->id)
                ->exists(),
            403
        );
    }

    /**
     * Ensure the current user can manage the listing.
     */
    private function ensureListingManagementAccess(FoodListing $foodListing): void
    {
        $user = Auth::user();

        if (! $user instanceof User) {
            abort(401);
        }

        abort_unless(
            $user->isAdmin() || $user->isDonor(),
            403
        );

        if (! $user->isAdmin()) {
            $this->ensureListingOwnership($foodListing);
        }
    }
}
