<?php

namespace App\Models;

use Database\Factories\PickupFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'reservation_id',
    'confirmed_by',
    'pickup_code',
    'status',
    'collected_at',
    'notes',
])]
class Pickup extends Model
{
    /** @use HasFactory<PickupFactory> */
    use HasFactory;

    /**
     * Get the reservation associated with this pickup.
     */
    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    /**
     * Get the user who confirmed the pickup.
     */
    public function confirmer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'confirmed_by');
    }

    /**
     * Cast pickup fields.
     */
    protected function casts(): array
    {
        return [
            'collected_at' => 'datetime',
        ];
    }
}
