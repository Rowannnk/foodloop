<?php

namespace Database\Factories;

use App\Models\FoodListing;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reservation>
 */
class ReservationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'food_listing_id' => FoodListing::factory(),
            'user_id' => User::factory(),
            'quantity' => fake()->numberBetween(1, 5),
            'status' => 'PENDING',
            'reserved_at' => now(),
            'cancelled_at' => null,
            'notes' => fake()->optional()->sentence(),
        ];
    }
}
