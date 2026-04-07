<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Character;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CharacterController extends Controller
{
    public function show(int $id): JsonResponse
    {
        $character = Character::with([
            'work:id,title,title_kana,year',
            'voiceActors:id,name,name_kana,image_url',
        ])->findOrFail($id);

        return response()->json([
            'id' => $character->id,
            'name' => $character->name,
            'name_kana' => $character->name_kana,
            'image_url' => $character->image_url,
            'image_position_x' => $character->image_position_x,
            'image_position_y' => $character->image_position_y,
            'work' => $character->work,
            'voice_actors' => $character->voiceActors,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $character = Character::findOrFail($id);

        if ($character->image_url) {
            $oldPath = str_replace('/storage/', '', $character->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $character->delete();

        return response()->json(['ok' => true]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'name'      => 'sometimes|required|string|max:100',
            'name_kana' => 'nullable|string|max:100',
            'work_id'   => 'nullable|integer|exists:works,id',
        ]);
        $character = Character::findOrFail($id);
        $character->update($request->only('name', 'name_kana', 'work_id'));
        return response()->json(['ok' => true]);
    }

    public function uploadImage(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:10240',
        ]);

        $character = Character::findOrFail($id);

        // 旧ファイル削除
        if ($character->image_url) {
            $oldPath = str_replace('/storage/', '', $character->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $file = $request->file('image');
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('characters', $filename, 'public');
        $url = Storage::disk('public')->url($path);

        $character->update(['image_url' => $url]);

        return response()->json([
            'image_url' => $url,
            'image_position_x' => $character->image_position_x,
            'image_position_y' => $character->image_position_y,
        ]);
    }

    public function updatePosition(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image_position_x' => 'required|integer|min:0|max:100',
            'image_position_y' => 'required|integer|min:0|max:100',
        ]);
        $character = Character::findOrFail($id);
        $character->update([
            'image_position_x' => $request->image_position_x,
            'image_position_y' => $request->image_position_y,
        ]);
        return response()->json(['ok' => true]);
    }
}
