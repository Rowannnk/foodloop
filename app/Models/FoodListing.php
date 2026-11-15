<?php

namespace App\Models;

use Database\Factories\FoodListingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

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

    /**
     * Get the organization that published this listing.
     */
    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    /**
     * Get the category of this food listing.
     */
    public function foodCategory(): BelongsTo
    {
        return $this->belongsTo(FoodCategory::class);
    }

    /**
     * Get all reservations for this food listing.
     */
    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    /**
     * Cast date and quantity fields.
     */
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
