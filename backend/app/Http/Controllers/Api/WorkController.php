<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Work;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class WorkController extends Controller
{
    public function index(): JsonResponse
    {
        $works = Work::orderBy('id')->get(['id', 'title', 'title_kana', 'year', 'image_url', 'image_position_x', 'image_position_y']);
        return response()->json($works);
    }

    public function show(int $id): JsonResponse
    {
        $work = Work::with([
            'characters.voiceActors:id,name,name_kana,image_url',
        ])->findOrFail($id);

        $characters = $work->characters->map(function ($character) {
            return [
                'id' => $character->id,
                'name' => $character->name,
                'name_kana' => $character->name_kana,
                'image_url' => $character->image_url,
                'voice_actors' => $character->voiceActors,
            ];
        });

        return response()->json([
            'id' => $work->id,
            'title' => $work->title,
            'title_kana' => $work->title_kana,
            'year' => $work->year,
            'image_url' => $work->image_url,
            'image_position_x' => $work->image_position_x,
            'image_position_y' => $work->image_position_y,
            'characters' => $characters,
        ]);
    }

    public function uploadImage(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:10240',
        ]);

        $work = Work::findOrFail($id);

        if ($work->image_url) {
            $oldPath = str_replace('/storage/', '', $work->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $file = $request->file('image');
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('works', $filename, 'public');

        $work->update(['image_url' => Storage::disk('public')->url($path)]);

        return response()->json([
            'image_url' => $work->image_url,
            'image_position_x' => $work->image_position_x,
            'image_position_y' => $work->image_position_y,
        ]);
    }

    public function updatePosition(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'image_position_x' => 'required|integer|min:0|max:100',
            'image_position_y' => 'required|integer|min:0|max:100',
        ]);
        $work = Work::findOrFail($id);
        $work->update([
            'image_position_x' => $request->image_position_x,
            'image_position_y' => $request->image_position_y,
        ]);
        return response()->json(['ok' => true]);
    }
}
