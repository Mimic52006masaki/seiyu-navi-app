<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Character extends Model
{
    protected $fillable = ['name', 'name_kana', 'work_id', 'image_url', 'image_position_x', 'image_position_y'];

    public function work(): BelongsTo
    {
        return $this->belongsTo(Work::class);
    }

    public function castEntry(): HasOne
    {
        return $this->hasOne(Cast::class);
    }

    public function voiceActors(): BelongsToMany
    {
        return $this->belongsToMany(VoiceActor::class, 'casts');
    }
}
