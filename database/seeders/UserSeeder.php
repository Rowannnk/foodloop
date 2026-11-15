<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'FoodLoop Admin',
                'email' => 'admin@example.com',
                'role' => 'ADMIN',
            ],
            [
                'name' => 'Fresh Restaurant Owner',
                'email' => 'restaurant@example.com',
                'role' => 'DONOR',
            ],
            [
                'name' => 'Green Cafe Owner',
                'email' => 'cafe@example.com',
                'role' => 'DONOR',
            ],
            [
                'name' => 'Daily Bakery Owner',
                'email' => 'bakery@example.com',
                'role' => 'DONOR',
            ],
            [
                'name' => 'Fresh Market Owner',
                'email' => 'supermarket@example.com',
                'role' => 'DONOR',
            ],
            [
                'name' => 'Helping Hands Charity',
                'email' => 'charity1@example.com',
                'role' => 'RECIPIENT',
            ],
            [
                'name' => 'Community Food Center',
                'email' => 'charity2@example.com',
                'role' => 'RECIPIENT',
            ],
            [
                'name' => 'Alex Community Member',
                'email' => 'member1@example.com',
                'role' => 'RECIPIENT',
            ],
            [
                'name' => 'Sarah Community Member',
                'email' => 'member2@example.com',
                'role' => 'RECIPIENT',
            ],
            [
                'name' => 'David Community Member',
                'email' => 'member3@example.com',
                'role' => 'RECIPIENT',
            ],
        ];

        foreach ($users as $userData) {
            User::query()->updateOrCreate(
                ['email' => $userData['email']],
                [
                    'name' => $userData['name'],
                    'role' => $userData['role'],
                    'password' => Hash::make('password'),
                    'email_verified_at' => now(),
                ]
            );
        }
    }
}
