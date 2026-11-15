<?php

namespace Database\Factories;

use App\Models\FoodCategory;
use App\Models\FoodListing;
use App\Models\Organization;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<FoodListing>
 */
class FoodListingFactory extends Factory
{
    public function definition(): array
    {
        $quantity = fake()->numberBetween(10, 100);

        $pickupStartsAt = fake()->dateTimeBetween('+1 day', '+3 days');

        $pickupEndsAt = (clone $pickupStartsAt)->modify('+3 hours');

        return [
            'organization_id' => Organization::factory(),
            'food_category_id' => FoodCategory::factory(),

            'title' => fake()->randomElement([
                'Fresh Croissants',
                'Vegetable Sandwiches',
                'Fresh Apples',
                'Homemade Bread',
                'Prepared Rice Meals',
                'Fresh Milk',
            ]),

            'description' => fake()->paragraph(),

            'quantity' => $quantity,
            'available_quantity' => $quantity,
            'unit' => fake()->randomElement([
                'pieces',
                'portions',
                'boxes',
                'kg',
                'packs',
            ]),

            'prepared_at' => now(),

            'expires_at' => now()->addDays(2),

            'pickup_starts_at' => $pickupStartsAt,
            'pickup_ends_at' => $pickupEndsAt,

            'pickup_instructions' => fake()->sentence(),

            'status' => 'AVAILABLE',
        ];
    }
}
