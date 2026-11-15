<?php

namespace Database\Seeders;

use App\Models\Pickup;
use App\Models\Reservation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PickupSeeder extends Seeder
{
    public function run(): void
    {
        $confirmedReservations = Reservation::where('status', 'CONFIRMED')
            ->whereHas('foodListing.organization', function ($query) {
                $query->whereIn('slug', [
                    'fresh-restaurant',
                    'green-cafe',
                    'daily-bakery',
                    'fresh-market',
                ]);
            })
            ->get();

        foreach ($confirmedReservations as $reservation) {
            Pickup::firstOrCreate(
                [
                    'reservation_id' => $reservation->id,
                ],
                [
                    'pickup_code' => strtoupper(Str::random(8)),
                    'status' => 'PENDING',
                    'collected_at' => null,
                    'confirmed_by' => null,
                    'notes' => null,
                ]
            );
        }
    }
}
