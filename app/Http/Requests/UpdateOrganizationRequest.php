<?php

namespace App\Http\Requests;

use App\Models\Organization;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateOrganizationRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user !== null
            && in_array($user->role, ['ADMIN', 'DONOR', 'RECIPIENT'], true);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $organization = $this->route('organization');

        if (! $organization instanceof Organization) {
            return [];
        }

        $ownerRole = $organization->user->role;

        $allowedTypes = $ownerRole === 'RECIPIENT'
            ? ['CHARITY']
            : ['RESTAURANT', 'CAFE', 'BAKERY', 'SUPERMARKET'];

        return [
            'name' => ['required', 'string', 'max:255'],

            'organization_type' => [
                'required',
                'string',
                Rule::in($allowedTypes),
            ],

            'description' => ['nullable', 'string', 'max:2000'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:100'],
            'postal_code' => ['nullable', 'string', 'max:20'],
            'country' => ['nullable', 'string', 'max:100'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
