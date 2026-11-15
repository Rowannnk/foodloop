<?php

namespace App\Models;

use Database\Factories\FoodCategoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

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

    /**
     * Get all food listings in this category.
     */
    public function foodListings(): HasMany
    {
        return $this->hasMany(FoodListing::class);
    }
}
