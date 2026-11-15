
<?php

use App\Http\Controllers\FoodListingController;
use App\Http\Controllers\OrganizationController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::middleware('role:ADMIN,DONOR,RECIPIENT')->group(function () {
        Route::resource('organizations', OrganizationController::class);
        Route::resource('food-listings', FoodListingController::class);
    });
});

require __DIR__.'/settings.php';
