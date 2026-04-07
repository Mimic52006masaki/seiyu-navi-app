<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cast;
use App\Models\Character;
use App\Models\VoiceActor;
use App\Models\Work;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class CastController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'voice_actor_id'   => 'required_without:voice_actor_name|nullable|integer|exists:voice_actors,id',
            'voice_actor_name' => 'required_without:voice_actor_id|nullable|string|max:100',
            'voice_actor_kana' => 'nullable|string|max:100',
            'character_id'     => 'required_without:character_name|nullable|integer|exists:characters,id',
            'character_name'   => 'required_without:character_id|nullable|string|max:100',
            'character_kana'   => 'nullable|string|max:100',
            'work_id'          => 'required_without:work_title|nullable|integer|exists:works,id',
            'work_title'       => 'required_without:work_id|nullable|string|max:200',
            'work_kana'        => 'nullable|string|max:200',
            'work_year'        => 'nullable|integer',
        ]);

        $result = DB::transaction(function () use ($data) {
            // 声優（既存 or 新規）
            $voiceActor = isset($data['voice_actor_id'])
                ? VoiceActor::findOrFail($data['voice_actor_id'])
                : VoiceActor::create([
                    'name' => $data['voice_actor_name'],
                    'name_kana' => $data['voice_actor_kana'] ?? $data['voice_actor_name'],
                ]);

            // 作品（既存 or 新規）
            $work = isset($data['work_id'])
                ? Work::findOrFail($data['work_id'])
                : Work::create([
                    'title' => $data['work_title'],
                    'title_kana' => $data['work_kana'] ?? $data['work_title'],
                    'year' => $data['work_year'] ?? null,
                ]);

            // キャラ（既存 or 新規）
            $character = isset($data['character_id'])
                ? Character::findOrFail($data['character_id'])
                : Character::create([
                    'name' => $data['character_name'],
                    'name_kana' => $data['character_kana'] ?? $data['character_name'],
                    'work_id' => $work->id,
                ]);

            // キャスト（重複チェック込み）
            $cast = Cast::firstOrCreate([
                'voice_actor_id' => $voiceActor->id,
                'character_id' => $character->id,
            ]);

            return [
                'cast' => $cast,
                'voice_actor' => $voiceActor,
                'character' => $character,
                'work' => $work,
            ];
        });

        return response()->json($result, 201);
    }

    public function destroy(Request $request): JsonResponse
    {
        $request->validate([
            'character_id'   => 'required|integer',
            'voice_actor_id' => 'required|integer',
        ]);

        DB::table('casts')
            ->where('character_id', $request->character_id)
            ->where('voice_actor_id', $request->voice_actor_id)
            ->delete();

        return response()->json(['ok' => true]);
    }
}
