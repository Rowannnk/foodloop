<?php

namespace App\Models;

use Database\Factories\ReservationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @property int $id
 * @property int $food_listing_id
 * @property int $user_id
 */
#[Fillable([
    'food_listing_id',
    'user_id',
    'quantity',
    'status',
    'reserved_at',
    'cancelled_at',
    'notes',
])]
class Reservation extends Model
{
    /** @use HasFactory<ReservationFactory> */
    use HasFactory;

    /** @return BelongsTo<FoodListing, $this> */
    public function foodListing(): BelongsTo
    {
        return $this->belongsTo(FoodListing::class);
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return HasOne<Pickup, $this> */
    public function pickup(): HasOne
    {
        return $this->hasOne(Pickup::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'reserved_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }
}
