<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreFoodListingRequest extends FormRequest
{
    private const DONOR_TYPES = [
        'RESTAURANT',
        'CAFE',
        'BAKERY',
        'SUPERMARKET',
    ];

    public function authorize(): bool
    {
        return $this->user() !== null
            && in_array($this->user()->role, ['ADMIN', 'DONOR'], true);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $user = $this->user();
        if (! $user instanceof User) {
            return [];
        }

        $organizationRule = Rule::exists('organizations', 'id')
            ->where('is_active', true)
            ->whereIn('organization_type', self::DONOR_TYPES);

        if (! $user->isAdmin()) {
            $organizationRule->where('user_id', $user->id);
        }

        return [
            'organization_id' => [
                'required',
                'integer',
                $organizationRule,
            ],

            'food_category_id' => [
                'required',
                'integer',
                Rule::exists('food_categories', 'id')
                    ->where('is_active', true),
            ],

            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],

            'quantity' => ['required', 'integer', 'min:1', 'max:100000'],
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
