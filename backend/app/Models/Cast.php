<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cast extends Model
{
    protected $fillable = ['voice_actor_id', 'character_id'];

    public function voiceActor(): BelongsTo
    {
        return $this->belongsTo(VoiceActor::class);
    }

    public function character(): BelongsTo
    {
        return $this->belongsTo(Character::class);
    }
}
