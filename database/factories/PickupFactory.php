<?php

namespace Database\Factories;

use App\Models\Pickup;
use App\Models\Reservation;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Pickup>
 */
class PickupFactory extends Factory
{
    public function definition(): array
    {
        return [
            'reservation_id' => Reservation::factory(),

            'confirmed_by' => null,

            'pickup_code' => strtoupper(Str::random(8)),

            'status' => 'PENDING',

            'collected_at' => null,

            'notes' => fake()->optional()->sentence(),
        ];
    }
}
