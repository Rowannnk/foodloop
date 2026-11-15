
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('food_listings', function (Blueprint $table) {
            $table->id();

            $table->foreignId('organization_id')
                ->constrained()
                ->restrictOnDelete();

            $table->foreignId('food_category_id')
                ->constrained()
                ->restrictOnDelete();

            $table->string('title');
            $table->text('description')->nullable();

            $table->unsignedInteger('quantity');
            $table->unsignedInteger('available_quantity');
            $table->string('unit', 30);

            $table->dateTime('prepared_at')->nullable();
            $table->dateTime('expires_at')->nullable();

            $table->dateTime('pickup_starts_at');
            $table->dateTime('pickup_ends_at');
            $table->text('pickup_instructions')->nullable();

            $table->string('status')->default('AVAILABLE');

            $table->timestamps();

            $table->index(['status', 'pickup_ends_at']);
            $table->index('expires_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('food_listings');
    }
};
