<?php

namespace Database\Seeders;

use App\Models\FoodCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class FoodCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Bakery',
                'description' => 'Bread, pastries, cakes and other baked products.',
            ],
            [
                'name' => 'Fruits',
                'description' => 'Fresh fruits and seasonal produce.',
            ],
            [
                'name' => 'Vegetables',
                'description' => 'Fresh vegetables and greens.',
            ],
            [
                'name' => 'Dairy',
                'description' => 'Milk, cheese, yogurt and other dairy products.',
            ],
            [
                'name' => 'Meat and Seafood',
                'description' => 'Fresh meat, poultry and seafood products.',
            ],
            [
                'name' => 'Prepared Meals',
                'description' => 'Ready-to-eat meals and freshly prepared dishes.',
            ],
            [
                'name' => 'Drinks',
                'description' => 'Juices, bottled water and other non-alcoholic beverages.',
            ],
            [
                'name' => 'Snacks',
                'description' => 'Sandwiches, packaged snacks and small food items.',
            ],
            [
                'name' => 'Other',
                'description' => 'Food products that do not fit other categories.',
            ],
        ];

        foreach ($categories as $categoryData) {
            $slug = Str::slug($categoryData['name']);

            FoodCategory::updateOrCreate(
                ['slug' => $slug],
                [
                    'name' => $categoryData['name'],
                    'description' => $categoryData['description'],
                    'is_active' => true,
                ]
            );
        }
    }
}
