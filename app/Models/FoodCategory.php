<?php

namespace App\Models;

use Database\Factories\FoodCategoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property bool $is_active
 */
#[Fillable([
    'name',
    'slug',
    'description',
    'is_active',
])]
class FoodCategory extends Model
{
    /** @use HasFactory<FoodCategoryFactory> */
    use HasFactory;

    /** @return HasMany<FoodListing, $this> */
    public function foodListings(): HasMany
    {
        return $this->hasMany(FoodListing::class);
    }
}
