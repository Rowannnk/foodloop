<?php

namespace Database\Seeders;

use App\Models\FoodListing;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class ReservationSeeder extends Seeder
{
    public function run(): void
    {
        $reservations = [
            [
                'organization' => 'fresh-restaurant',
                'listing' => 'Fresh Vegetable Rice Bowls',
                'user' => 'charity1@example.com',
                'quantity' => 5,
                'status' => 'CONFIRMED',
            ],
            [
                'organization' => 'fresh-restaurant',
                'listing' => 'Homemade Pasta Meals',
                'user' => 'member1@example.com',
                'quantity' => 2,
                'status' => 'PENDING',
            ],
            [
                'organization' => 'green-cafe',
                'listing' => 'Fresh Cheese Sandwiches',
                'user' => 'charity2@example.com',
                'quantity' => 4,
                'status' => 'CONFIRMED',
            ],
            [
                'organization' => 'green-cafe',
                'listing' => 'Chocolate Muffins',
                'user' => 'member2@example.com',
                'quantity' => 3,
                'status' => 'PENDING',
            ],
            [
                'organization' => 'daily-bakery',
                'listing' => 'Fresh Croissants',
                'user' => 'charity1@example.com',
                'quantity' => 8,
                'status' => 'CONFIRMED',
            ],
            [
                'organization' => 'daily-bakery',
                'listing' => 'Homemade Bread Loaves',
                'user' => 'member3@example.com',
                'quantity' => 3,
                'status' => 'PENDING',
            ],
            [
                'organization' => 'fresh-market',
                'listing' => 'Fresh Seasonal Apples',
                'user' => 'charity2@example.com',
                'quantity' => 5,
                'status' => 'CONFIRMED',
            ],
            [
                'organization' => 'fresh-market',
                'listing' => 'Mixed Fresh Vegetables',
                'user' => 'member1@example.com',
                'quantity' => 2,
                'status' => 'PENDING',
            ],
        ];

        DB::transaction(function () use ($reservations) {
            foreach ($reservations as $data) {
                $listing = FoodListing::where('title', $data['listing'])
                    ->whereHas('organization', function ($query) use ($data) {
                        $query->where('slug', $data['organization']);
                    })
                    ->firstOrFail();

                $user = User::where('email', $data['user'])
                    ->firstOrFail();

                if ($user->organizations()->whereKey($listing->organization_id)->exists()) {
                    throw new RuntimeException(
                        'A user cannot reserve food from their own organization.'
                    );
                }

                $reservation = Reservation::firstOrCreate(
                    [
                        'food_listing_id' => $listing->id,
                        'user_id' => $user->id,
                    ],
                    [
                        'quantity' => $data['quantity'],
                        'status' => $data['status'],
                        'reserved_at' => now(),
                        'cancelled_at' => null,
                        'notes' => null,
                    ]
                );

                if ($reservation->wasRecentlyCreated) {
                    if ($listing->available_quantity < $data['quantity']) {
                        throw new RuntimeException(
                            "Not enough available food for {$listing->title}."
                        );
                    }

                    $listing->decrement(
                        'available_quantity',
                        $data['quantity']
                    );
                }
            }
        });
    }
}
