<?php

namespace App\Http\Requests;


use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateOrganizationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null
            && in_array($this->user()->role, ['ADMIN', 'DONOR', 'RECIPIENT'], true);
    }

    public function rules(): array
    {
        $organization = $this->route('organization');

        $ownerRole = $organization->user()->value('role');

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
