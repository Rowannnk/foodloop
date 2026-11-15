
<?php

use App\Models\FoodListing;
use App\Models\Organization;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests cannot access organizations', function () {
    $this->get(route('organizations.index'))
        ->assertRedirect(route('login'));

    $this->get(route('organizations.create'))
        ->assertRedirect(route('login'));
});

test('donors can only see their own organizations', function () {
    $user = User::factory()->create(['role' => 'DONOR']);
    $anotherUser = User::factory()->create(['role' => 'DONOR']);

    Organization::factory()->create([
        'user_id' => $user->id,
        'name' => 'My Restaurant',
    ]);

    Organization::factory()->create([
        'user_id' => $anotherUser->id,
        'name' => 'Another Restaurant',
    ]);

    $this->actingAs($user)
        ->get(route('organizations.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('organizations/index')
            ->has('organizations.data', 1)
            ->where('organizations.data.0.name', 'My Restaurant')
        );
});

test('donors can create an organization', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $this->actingAs($user)
        ->post(route('organizations.store'), [
            'name' => 'My New Restaurant',
            'organization_type' => 'RESTAURANT',
            'description' => 'A restaurant that donates surplus food.',
            'email' => 'restaurant@example.com',
            'phone' => '+34123456789',
            'address' => 'Barcelona Street 10',
            'city' => 'Barcelona',
            'postal_code' => '08001',
            'country' => 'Spain',
        ])
        ->assertRedirect(route('organizations.index'));

    $this->assertDatabaseHas('organizations', [
        'user_id' => $user->id,
        'name' => 'My New Restaurant',
        'slug' => 'my-new-restaurant',
        'organization_type' => 'RESTAURANT',
    ]);
});

test('organization creation validates required fields and organization type', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $this->actingAs($user)
        ->from(route('organizations.create'))
        ->post(route('organizations.store'), [
            'name' => '',
            'organization_type' => 'INVALID_TYPE',
        ])
        ->assertRedirect(route('organizations.create'))
        ->assertSessionHasErrors([
            'name',
            'organization_type',
        ]);

    expect(Organization::count())->toBe(0);
});

test('donors can view their own organization', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $user->id,
        'name' => 'My Restaurant',
    ]);

    $this->actingAs($user)
        ->get(route('organizations.show', $organization))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('organizations/show')
            ->where('organization.name', 'My Restaurant')
        );
});

test('donors can update their own organization', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $user->id,
        'name' => 'Old Restaurant',
    ]);

    $this->actingAs($user)
        ->put(route('organizations.update', $organization), [
            'name' => 'Updated Restaurant',
            'organization_type' => 'CAFE',
            'description' => 'Updated description.',
            'email' => 'updated@example.com',
            'phone' => '+34123456789',
            'address' => 'New Address 20',
            'city' => 'Barcelona',
            'postal_code' => '08002',
            'country' => 'Spain',
            'is_active' => true,
        ])
        ->assertRedirect(route('organizations.show', $organization));

    $this->assertDatabaseHas('organizations', [
        'id' => $organization->id,
        'user_id' => $user->id,
        'name' => 'Updated Restaurant',
        'slug' => 'updated-restaurant',
        'organization_type' => 'CAFE',
    ]);
});

test('donors cannot access another donors organization', function () {
    $owner = User::factory()->create(['role' => 'DONOR']);
    $anotherUser = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $owner->id,
    ]);

    $this->actingAs($anotherUser);

    $this->get(route('organizations.show', $organization))
        ->assertNotFound();

    $this->get(route('organizations.edit', $organization))
        ->assertNotFound();

    $this->put(route('organizations.update', $organization), [
        'name' => 'Unauthorized Update',
        'organization_type' => 'CAFE',
    ])->assertNotFound();

    $this->delete(route('organizations.destroy', $organization))
        ->assertNotFound();

    $this->assertDatabaseHas('organizations', [
        'id' => $organization->id,
        'user_id' => $owner->id,
    ]);
});

test('organizations with food listings cannot be deleted', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $user->id,
    ]);

    FoodListing::factory()->create([
        'organization_id' => $organization->id,
    ]);

    $this->actingAs($user)
        ->from(route('organizations.show', $organization))
        ->delete(route('organizations.destroy', $organization))
        ->assertRedirect(route('organizations.show', $organization))
        ->assertSessionHasErrors('organization');

    $this->assertDatabaseHas('organizations', [
        'id' => $organization->id,
    ]);
});

test('donors can delete their own organization when it has no food listings', function () {
    $user = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $user->id,
    ]);

    $this->actingAs($user)
        ->delete(route('organizations.destroy', $organization))
        ->assertRedirect(route('organizations.index'));

    $this->assertDatabaseMissing('organizations', [
        'id' => $organization->id,
    ]);
});

test('admins can see all organizations', function () {
    $admin = User::factory()->create(['role' => 'ADMIN']);
    $donor = User::factory()->create(['role' => 'DONOR']);

    Organization::factory()->create([
        'user_id' => $donor->id,
        'name' => 'Donor Restaurant',
    ]);

    Organization::factory()->create([
        'user_id' => $admin->id,
        'name' => 'Admin Organization',
    ]);

    $this->actingAs($admin)
        ->get(route('organizations.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('organizations/index')
            ->has('organizations.data', 2)
        );
});

test('admins can update another users organization', function () {
    $admin = User::factory()->create(['role' => 'ADMIN']);
    $donor = User::factory()->create(['role' => 'DONOR']);

    $organization = Organization::factory()->create([
        'user_id' => $donor->id,
        'name' => 'Original Restaurant',
    ]);

    $this->actingAs($admin)
        ->put(route('organizations.update', $organization), [
            'name' => 'Admin Updated Restaurant',
            'organization_type' => 'RESTAURANT',
            'description' => 'Updated by administrator.',
        ])
        ->assertRedirect(route('organizations.show', $organization));

    $this->assertDatabaseHas('organizations', [
        'id' => $organization->id,
        'user_id' => $donor->id,
        'name' => 'Admin Updated Restaurant',
    ]);
});


test('recipients can only manage their own charity organizations', function () {
    $recipient = User::factory()->create(['role' => 'RECIPIENT']);
    $anotherRecipient = User::factory()->create(['role' => 'RECIPIENT']);
    $donor = User::factory()->create(['role' => 'DONOR']);

    $charity = Organization::factory()->create([
        'user_id' => $recipient->id,
        'organization_type' => 'CHARITY',
        'name' => 'My Charity',
    ]);

    $anotherCharity = Organization::factory()->create([
        'user_id' => $anotherRecipient->id,
        'organization_type' => 'CHARITY',
        'name' => 'Another Charity',
    ]);

    $restaurant = Organization::factory()->create([
        'user_id' => $donor->id,
        'organization_type' => 'RESTAURANT',
        'name' => 'Donor Restaurant',
    ]);

    $this->actingAs($recipient);

    $this->get(route('organizations.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('organizations.data', 1)
            ->where('organizations.data.0.name', 'My Charity')
        );

    $this->get(route('organizations.create'))
        ->assertOk();

    $this->get(route('organizations.show', $charity))
        ->assertOk();

    $this->get(route('organizations.edit', $charity))
        ->assertOk();

    $this->get(route('organizations.show', $anotherCharity))
        ->assertNotFound();

    $this->get(route('organizations.show', $restaurant))
        ->assertNotFound();

    $this->post(route('organizations.store'), [
        'name' => 'My Restaurant',
        'organization_type' => 'RESTAURANT',
    ])->assertSessionHasErrors('organization_type');

    $this->post(route('organizations.store'), [
        'name' => 'New Community Charity',
        'organization_type' => 'CHARITY',
        'city' => 'Barcelona',
    ])->assertRedirect(route('organizations.index'));

    $this->assertDatabaseHas('organizations', [
        'user_id' => $recipient->id,
        'name' => 'New Community Charity',
        'organization_type' => 'CHARITY',
    ]);
});

