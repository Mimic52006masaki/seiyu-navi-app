<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VoiceActor;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class VoiceActorController extends Controller
{
    public function index(): JsonResponse
    {
        $vas = VoiceActor::orderBy('id')->get(['id', 'name', 'name_kana', 'image_url', 'image_position_x', 'image_position_y']);
        return response()->json($vas);
    }

    public function show(int $id): JsonResponse
    {
        $voiceActor = VoiceActor::with([
            'characters.work:id,title,title_kana,year,image_url',
        ])->findOrFail($id);

        // キャラを作品ごとにグルーピング
        $byWork = [];
        foreach ($voiceActor->characters as $character) {
            // 関連作品が削除済みなどの不整合データでも、
            // 詳細画面全体をクラッシュさせない。
            if ($character->work === null) {
                continue;
            }

            $workId = $character->work->id;
            if (!isset($byWork[$workId])) {
                $byWork[$workId] = [
                    'work' => $character->work,
                    'characters' => [],
                ];
            }
            $byWork[$workId]['characters'][] = [
                'id' => $character->id,
                'name' => $character->name,
                'name_kana' => $character->name_kana,
                'image_url' => $character->image_url,
            ];
        }

        return response()->json([
            'id' => $voiceActor->id,
            'name' => $voiceActor->name,
            'name_kana' => $voiceActor->name_kana,
            'image_url' => $voiceActor->image_url,
            'image_position_x' => $voiceActor->image_position_x,
            'image_position_y' => $voiceActor->image_position_y,
            'works' => array_values($byWork),
        ]);
    }

    public function uploadImage(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:10240',
        ]);

        $voiceActor = VoiceActor::findOrFail($id);

        // 旧ファイル削除
        if ($voiceActor->image_url) {
            $oldPath = str_replace('/storage/', '', $voiceActor->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $file = $request->file('image');
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('voice_actors', $filename, 'public');
        $url = Storage::disk('public')->url($path);

        $voiceActor->update(['image_url' => $url]);

        return response()->json([
            'image_url' => $url,
            'image_position_x' => $voiceActor->image_position_x,
            'image_position_y' => $voiceActor->image_position_y,
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'name'      => 'required|string|max:100',
            'name_kana' => 'nullable|string|max:100',
        ]);
        $va = VoiceActor::findOrFail($id);
        $va->update($request->only('name', 'name_kana'));
        return response()->json(['ok' => true]);
    }

    public function updatePosition(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image_position_x' => 'required|integer|min:0|max:100',
            'image_position_y' => 'required|integer|min:0|max:100',
        ]);
        $voiceActor = VoiceActor::findOrFail($id);
        $voiceActor->update([
            'image_position_x' => $request->image_position_x,
            'image_position_y' => $request->image_position_y,
        ]);
        return response()->json(['ok' => true]);
    }
}
