<?php

namespace App\Http\Requests;

use App\Models\FoodListing;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateFoodListingRequest extends FormRequest
{
    private const DONOR_TYPES = [
        'RESTAURANT',
        'CAFE',
        'BAKERY',
        'SUPERMARKET',
    ];

    public function authorize(): bool
    {
        $user = $this->user();
        $listing = $this->route('food_listing');

        if (!$user || !$listing instanceof FoodListing) {
            return false;
        }

        return $user->isAdmin()
            || $listing->organization()
                ->where('user_id', $user->id)
                ->exists();
    }

    public function rules(): array
    {
        $listing = $this->route('food_listing');

        $reservedQuantity = $listing->reservations()
            ->where('status', '!=', 'CANCELLED')
            ->sum('quantity');

        return [
            // The organization cannot be changed after publication.
            'organization_id' => ['prohibited'],

            'food_category_id' => [
                'required',
                'integer',
                Rule::exists('food_categories', 'id')
                    ->where('is_active', true),
            ],

            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],

            'quantity' => [
                'required',
                'integer',
                'min:' . max(1, $reservedQuantity),
                'max:100000',
            ],

            'unit' => ['required', 'string', 'max:30'],

            'prepared_at' => [
                'nullable',
                'date',
                'before_or_equal:now',
            ],

            'expires_at' => [
                'required',
                'date',
                'after:pickup_ends_at',
            ],

            'pickup_starts_at' => [
                'required',
                'date',
                'after:now',
            ],

            'pickup_ends_at' => [
                'required',
                'date',
                'after:pickup_starts_at',
            ],

            'pickup_instructions' => [
                'nullable',
                'string',
                'max:2000',
            ],
        ];
    }
}
