<?php

namespace App\Models;

use Database\Factories\FoodListingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $organization_id
 * @property int $food_category_id
 * @property string $title
 * @property string|null $description
 * @property int $quantity
 * @property int $available_quantity
 * @property string $unit
 * @property Carbon|null $prepared_at
 * @property Carbon|null $expires_at
 * @property Carbon $pickup_starts_at
 * @property Carbon $pickup_ends_at
 * @property string|null $pickup_instructions
 * @property string $status
 * @property-read Organization $organization
 * @property-read FoodCategory $foodCategory
 */
#[Fillable([
    'organization_id',
    'food_category_id',
    'title',
    'description',
    'quantity',
    'available_quantity',
    'unit',
    'prepared_at',
    'expires_at',
    'pickup_starts_at',
    'pickup_ends_at',
    'pickup_instructions',
    'status',
])]
class FoodListing extends Model
{
    /** @use HasFactory<FoodListingFactory> */
    use HasFactory;

    /** @return BelongsTo<Organization, $this> */
    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    /** @return BelongsTo<FoodCategory, $this> */
    public function foodCategory(): BelongsTo
    {
        return $this->belongsTo(FoodCategory::class);
    }

    /** @return HasMany<Reservation, $this> */
    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'available_quantity' => 'integer',
            'prepared_at' => 'datetime',
            'expires_at' => 'datetime',
            'pickup_starts_at' => 'datetime',
            'pickup_ends_at' => 'datetime',
        ];
    }
}
