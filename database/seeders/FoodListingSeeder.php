<?php

namespace Database\Seeders;

use App\Models\FoodCategory;
use App\Models\FoodListing;
use App\Models\Organization;
use Illuminate\Database\Seeder;

class FoodListingSeeder extends Seeder
{
    public function run(): void
    {
        $listings = [
            [
                'organization' => 'fresh-restaurant',
                'category' => 'prepared-meals',
                'title' => 'Fresh Vegetable Rice Bowls',
                'description' => 'Freshly prepared vegetable rice bowls available for community collection.',
                'quantity' => 15,
                'unit' => 'portions',
                'pickup_day' => 1,
                'pickup_hour' => 17,
                'prepared_hours_ago' => 3,
            ],
            [
                'organization' => 'fresh-restaurant',
                'category' => 'prepared-meals',
                'title' => 'Homemade Pasta Meals',
                'description' => 'Delicious homemade pasta meals prepared with fresh ingredients.',
                'quantity' => 12,
                'unit' => 'portions',
                'pickup_day' => 2,
                'pickup_hour' => 16,
                'prepared_hours_ago' => 2,
            ],
            [
                'organization' => 'fresh-restaurant',
                'category' => 'snacks',
                'title' => 'Fresh Chicken Sandwiches',
                'description' => 'Freshly prepared sandwiches available before the end of the day.',
                'quantity' => 10,
                'unit' => 'pieces',
                'pickup_day' => 1,
                'pickup_hour' => 18,
                'prepared_hours_ago' => 2,
            ],

            [
                'organization' => 'green-cafe',
                'category' => 'snacks',
                'title' => 'Fresh Cheese Sandwiches',
                'description' => 'Fresh cafe sandwiches suitable for lunch or a light meal.',
                'quantity' => 12,
                'unit' => 'pieces',
                'pickup_day' => 1,
                'pickup_hour' => 15,
                'prepared_hours_ago' => 2,
            ],
            [
                'organization' => 'green-cafe',
                'category' => 'bakery',
                'title' => 'Chocolate Muffins',
                'description' => 'Homemade chocolate muffins from our cafe bakery.',
                'quantity' => 20,
                'unit' => 'pieces',
                'pickup_day' => 2,
                'pickup_hour' => 14,
                'prepared_hours_ago' => 4,
            ],
            [
                'organization' => 'green-cafe',
                'category' => 'drinks',
                'title' => 'Fresh Orange Juice',
                'description' => 'Freshly prepared orange juice in individual bottles.',
                'quantity' => 15,
                'unit' => 'bottles',
                'pickup_day' => 1,
                'pickup_hour' => 16,
                'prepared_hours_ago' => 2,
            ],

            [
                'organization' => 'daily-bakery',
                'category' => 'bakery',
                'title' => 'Fresh Croissants',
                'description' => 'Freshly baked butter croissants from our neighborhood bakery.',
                'quantity' => 30,
                'unit' => 'pieces',
                'pickup_day' => 1,
                'pickup_hour' => 17,
                'prepared_hours_ago' => 5,
            ],
            [
                'organization' => 'daily-bakery',
                'category' => 'bakery',
                'title' => 'Homemade Bread Loaves',
                'description' => 'Fresh traditional bread loaves available for collection.',
                'quantity' => 20,
                'unit' => 'pieces',
                'pickup_day' => 2,
                'pickup_hour' => 16,
                'prepared_hours_ago' => 3,
            ],
            [
                'organization' => 'daily-bakery',
                'category' => 'bakery',
                'title' => 'Assorted Pastry Boxes',
                'description' => 'A selection of freshly baked pastries in collection boxes.',
                'quantity' => 10,
                'unit' => 'boxes',
                'pickup_day' => 1,
                'pickup_hour' => 18,
                'prepared_hours_ago' => 4,
            ],

            [
                'organization' => 'fresh-market',
                'category' => 'fruits',
                'title' => 'Fresh Seasonal Apples',
                'description' => 'Fresh seasonal apples available for community collection.',
                'quantity' => 25,
                'unit' => 'kg',
                'pickup_day' => 2,
                'pickup_hour' => 17,
                'prepared_hours_ago' => 1,
            ],
            [
                'organization' => 'fresh-market',
                'category' => 'vegetables',
                'title' => 'Mixed Fresh Vegetables',
                'description' => 'A selection of fresh seasonal vegetables.',
                'quantity' => 20,
                'unit' => 'kg',
                'pickup_day' => 1,
                'pickup_hour' => 16,
                'prepared_hours_ago' => 1,
            ],
            [
                'organization' => 'fresh-market',
                'category' => 'dairy',
                'title' => 'Fresh Milk Packs',
                'description' => 'Sealed milk packs available before their best-before date.',
                'quantity' => 15,
                'unit' => 'packs',
                'pickup_day' => 2,
                'pickup_hour' => 15,
                'prepared_hours_ago' => 1,
            ],
        ];

        foreach ($listings as $data) {
            $organization = Organization::where(
                'slug',
                $data['organization']
            )->firstOrFail();

            $category = FoodCategory::where(
                'slug',
                $data['category']
            )->firstOrFail();

            $pickupStartsAt = now()
                ->addDays($data['pickup_day'])
                ->setTime($data['pickup_hour'], 0);

            $pickupEndsAt = $pickupStartsAt->copy()->addHours(2);

            $expiresAt = $pickupEndsAt->copy()->addHours(4);

            FoodListing::firstOrCreate(
                [
                    'organization_id' => $organization->id,
                    'title' => $data['title'],
                ],
                [
                    'food_category_id' => $category->id,
                    'description' => $data['description'],
                    'quantity' => $data['quantity'],
                    'available_quantity' => $data['quantity'],
                    'unit' => $data['unit'],
                    'prepared_at' => now()->subHours(
                        $data['prepared_hours_ago']
                    ),
                    'expires_at' => $expiresAt,
                    'pickup_starts_at' => $pickupStartsAt,
                    'pickup_ends_at' => $pickupEndsAt,
                    'pickup_instructions' => 'Please contact the organization when you arrive for collection.',
                    'status' => 'AVAILABLE',
                ]
            );
        }
    }
}
