<?php

namespace Database\Seeders;

use App\Models\Organization;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrganizationSeeder extends Seeder
{
    public function run(): void
    {
        $organizations = [
            [
                'user_email' => 'restaurant@example.com',
                'name' => 'Fresh Restaurant',
                'slug' => 'fresh-restaurant',
                'organization_type' => 'RESTAURANT',
                'description' => 'A local restaurant providing freshly prepared meals and surplus food to the community.',
                'email' => 'restaurant@foodloop.example',
                'phone' => '+34 600 100 001',
                'address' => 'Carrer de Mallorca 100',
                'city' => 'Barcelona',
                'postal_code' => '08029',
                'country' => 'Spain',
            ],
            [
                'user_email' => 'cafe@example.com',
                'name' => 'Green Cafe',
                'slug' => 'green-cafe',
                'organization_type' => 'CAFE',
                'description' => 'A friendly cafe offering coffee, sandwiches and freshly baked snacks.',
                'email' => 'cafe@foodloop.example',
                'phone' => '+34 600 100 002',
                'address' => 'Carrer de Girona 50',
                'city' => 'Barcelona',
                'postal_code' => '08009',
                'country' => 'Spain',
            ],
            [
                'user_email' => 'bakery@example.com',
                'name' => 'Daily Bakery',
                'slug' => 'daily-bakery',
                'organization_type' => 'BAKERY',
                'description' => 'A neighborhood bakery producing fresh bread, pastries and cakes every day.',
                'email' => 'bakery@foodloop.example',
                'phone' => '+34 600 100 003',
                'address' => 'Carrer de Sants 120',
                'city' => 'Barcelona',
                'postal_code' => '08028',
                'country' => 'Spain',
            ],
            [
                'user_email' => 'supermarket@example.com',
                'name' => 'Fresh Market',
                'slug' => 'fresh-market',
                'organization_type' => 'SUPERMARKET',
                'description' => 'A local supermarket sharing surplus groceries and fresh produce.',
                'email' => 'market@foodloop.example',
                'phone' => '+34 600 100 004',
                'address' => 'Gran Via de les Corts Catalanes 300',
                'city' => 'Barcelona',
                'postal_code' => '08004',
                'country' => 'Spain',
            ],
            [
                'user_email' => 'charity1@example.com',
                'name' => 'Helping Hands Charity',
                'slug' => 'helping-hands-charity',
                'organization_type' => 'CHARITY',
                'description' => 'A community charity supporting families experiencing food insecurity.',
                'email' => 'helpinghands@foodloop.example',
                'phone' => '+34 600 100 005',
                'address' => 'Carrer de la Marina 80',
                'city' => 'Barcelona',
                'postal_code' => '08005',
                'country' => 'Spain',
            ],
            [
                'user_email' => 'charity2@example.com',
                'name' => 'Community Food Center',
                'slug' => 'community-food-center',
                'organization_type' => 'CHARITY',
                'description' => 'A community organization collecting and distributing donated food.',
                'email' => 'community@foodloop.example',
                'phone' => '+34 600 100 006',
                'address' => 'Carrer de Tarragona 40',
                'city' => 'Barcelona',
                'postal_code' => '08014',
                'country' => 'Spain',
            ],
        ];

        foreach ($organizations as $organizationData) {
            $user = User::where(
                'email',
                $organizationData['user_email']
            )->firstOrFail();

            unset($organizationData['user_email']);

            Organization::updateOrCreate(
                ['slug' => $organizationData['slug']],
                [
                    ...$organizationData,
                    'user_id' => $user->id,
                    'is_active' => true,
                ]
            );
        }
    }
}
