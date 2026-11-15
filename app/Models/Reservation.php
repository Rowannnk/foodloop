<?php

namespace App\Models;

use Database\Factories\ReservationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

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

    /**
     * Get the food listing being reserved.
     */
    public function foodListing(): BelongsTo
    {
        return $this->belongsTo(FoodListing::class);
    }

    /**
     * Get the user who made this reservation.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the pickup associated with this reservation.
     */
    public function pickup(): HasOne
    {
        return $this->hasOne(Pickup::class);
    }

    /**
     * Cast reservation fields.
     */
    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'reserved_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }
}
