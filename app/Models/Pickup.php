<?php

namespace App\Models;

use Database\Factories\PickupFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $reservation_id
 * @property int|null $confirmed_by
 */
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

    /** @return BelongsTo<Reservation, $this> */
    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    /** @return BelongsTo<User, $this> */
    public function confirmer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'confirmed_by');
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'collected_at' => 'datetime',
        ];
    }
}
