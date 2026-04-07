<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['voice_actors', 'characters', 'works'] as $table) {
            Schema::table($table, function (Blueprint $table) {
                $table->tinyInteger('image_position_x')->default(50)->after('image_url');
                $table->tinyInteger('image_position_y')->default(50)->after('image_position_x');
            });
        }
    }

    public function down(): void
    {
        foreach (['voice_actors', 'characters', 'works'] as $table) {
            Schema::table($table, function (Blueprint $table) {
                $table->dropColumn(['image_position_x', 'image_position_y']);
            });
        }
    }
};
