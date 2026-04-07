<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Work extends Model
{
    protected $fillable = ['title', 'title_kana', 'year', 'image_url', 'image_position_x', 'image_position_y'];

    public function characters(): HasMany
    {
        return $this->hasMany(Character::class);
    }
}
