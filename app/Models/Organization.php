<?php

namespace App\Models;

use Database\Factories\OrganizationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $user_id
 * @property string $name
 * @property string $slug
 * @property string $organization_type
 * @property bool $is_active
 * @property-read User $user
 */
#[Fillable([
    'user_id',
    'name',
    'slug',
    'organization_type',
    'description',
    'email',
    'phone',
    'address',
    'city',
    'postal_code',
    'country',
    'is_active',
])]
class Organization extends Model
{
    /** @use HasFactory<OrganizationFactory> */
    use HasFactory;

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return HasMany<FoodListing, $this> */
    public function foodListings(): HasMany
    {
        return $this->hasMany(FoodListing::class);
    }
}
