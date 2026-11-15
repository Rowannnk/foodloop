<?php

namespace Database\Factories;

use App\Models\FoodCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<FoodCategory>
 */
class FoodCategoryFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        $words = fake()->unique()->words(2);

        $name = is_array($words)
            ? implode(' ', $words)
            : $words;

        return [
            'name' => Str::title($name),
            'slug' => Str::slug($name),
            'description' => fake()->sentence(),
            'is_active' => true,
        ];
    }
}
