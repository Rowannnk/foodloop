<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrganizationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null
            && in_array($this->user()->role, ['ADMIN', 'DONOR', 'RECIPIENT'], true);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $user = $this->user();
        if (! $user instanceof User) {
            return [];
        }
        $allowedTypes = match ($user->role) {
            'ADMIN' => [
                'RESTAURANT',
                'CAFE',
                'BAKERY',
                'SUPERMARKET',
                'CHARITY',
            ],
            'DONOR' => [
                'RESTAURANT',
                'CAFE',
                'BAKERY',
                'SUPERMARKET',
            ],
            default => ['CHARITY'],
        };

        $ownerRole = $this->input('organization_type') === 'CHARITY'
            ? 'RECIPIENT'
            : 'DONOR';

        return [
            'name' => ['required', 'string', 'max:255'],

            'organization_type' => [
                'required',
                'string',
                Rule::in($allowedTypes),
            ],

            'owner_id' => $user->isAdmin()
                ? [
                    'required',
                    'integer',
                    Rule::exists('users', 'id')->where('role', $ownerRole),
                ]
                : ['prohibited'],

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
