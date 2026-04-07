<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class VoiceActor extends Model
{
    protected $fillable = ['name', 'name_kana', 'image_url', 'image_position_x', 'image_position_y'];

    public function castEntries(): HasMany
    {
        return $this->hasMany(Cast::class);
    }

    public function characters(): BelongsToMany
    {
        return $this->belongsToMany(Character::class, 'casts');
    }
}
