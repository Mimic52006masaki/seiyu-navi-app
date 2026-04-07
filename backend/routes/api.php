<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\VoiceActorController;
use App\Http\Controllers\Api\WorkController;
use App\Http\Controllers\Api\CharacterController;
use App\Http\Controllers\Api\CastController;

Route::get('/search', [SearchController::class, 'index']);

Route::get('/voice-actors', [VoiceActorController::class, 'index']);
Route::get('/voice-actors/{id}', [VoiceActorController::class, 'show']);
Route::patch('/voice-actors/{id}', [VoiceActorController::class, 'update']);
Route::post('/voice-actors/{id}/image', [VoiceActorController::class, 'uploadImage']);
Route::patch('/voice-actors/{id}/position', [VoiceActorController::class, 'updatePosition']);

Route::get('/works', [WorkController::class, 'index']);
Route::get('/works/{id}', [WorkController::class, 'show']);
Route::post('/works/{id}/image', [WorkController::class, 'uploadImage']);
Route::patch('/works/{id}/position', [WorkController::class, 'updatePosition']);

Route::get('/characters/{id}', [CharacterController::class, 'show']);
Route::patch('/characters/{id}', [CharacterController::class, 'update']);
Route::delete('/characters/{id}', [CharacterController::class, 'destroy']);
Route::post('/characters/{id}/image', [CharacterController::class, 'uploadImage']);
Route::patch('/characters/{id}/position', [CharacterController::class, 'updatePosition']);

Route::post('/casts', [CastController::class, 'store']);
Route::delete('/casts', [CastController::class, 'destroy']);

Route::get('/stats', function () {
    return response()->json([
        'works'        => \App\Models\Work::count(),
        'voice_actors' => \App\Models\VoiceActor::count(),
        'characters'   => \App\Models\Character::count(),
    ]);
});
