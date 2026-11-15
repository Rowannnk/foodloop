<?php

namespace Database\Factories;

use App\Models\Organization;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Organization>
 */
class OrganizationFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->company();

        return [
            'user_id' => User::factory(),

            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1000, 999999),

            'organization_type' => fake()->randomElement([
                'RESTAURANT',
                'CAFE',
                'BAKERY',
                'SUPERMARKET',
                'CHARITY',
            ]),

            'description' => fake()->paragraph(),

            'email' => fake()->companyEmail(),
            'phone' => fake()->phoneNumber(),

            'address' => fake()->streetAddress(),
            'city' => fake()->city(),
            'postal_code' => fake()->postcode(),
            'country' => fake()->country(),

            'is_active' => true,
        ];
    }
}
