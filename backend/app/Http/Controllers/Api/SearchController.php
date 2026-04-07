<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VoiceActor;
use App\Models\Work;
use App\Models\Character;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SearchController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $q = $request->query('q', '');

        if (mb_strlen(trim($q)) === 0) {
            return response()->json([
                'voice_actors' => [],
                'works' => [],
                'characters' => [],
            ]);
        }

        $like = '%' . $q . '%';

        $voiceActors = VoiceActor::where('name', 'LIKE', $like)
            ->orWhere('name_kana', 'LIKE', $like)
            ->select('id', 'name', 'name_kana', 'image_url')
            ->limit(20)
            ->get();

        $works = Work::where('title', 'LIKE', $like)
            ->orWhere('title_kana', 'LIKE', $like)
            ->select('id', 'title', 'title_kana', 'year', 'image_url')
            ->limit(20)
            ->get();

        $characters = Character::where('name', 'LIKE', $like)
            ->orWhere('name_kana', 'LIKE', $like)
            ->with(['work:id,title', 'voiceActors:id,name'])
            ->select('id', 'name', 'name_kana', 'work_id', 'image_url')
            ->limit(20)
            ->get();

        return response()->json([
            'voice_actors' => $voiceActors,
            'works' => $works,
            'characters' => $characters,
        ]);
    }
}
