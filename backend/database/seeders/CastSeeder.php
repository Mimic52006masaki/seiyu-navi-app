<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CastSeeder extends Seeder
{
    public function run(): void
    {
        // voice_actor_id の対応（VoiceActorSeeder の挿入順）
        // 1=神谷浩史, 2=宮野真守, 3=花澤香菜, 4=悠木碧, 5=坂本真綾
        // 6=梶裕貴, 7=中村悠一, 8=小野大輔, 9=釘宮理恵, 10=平野綾
        // 11=日笠陽子, 12=茅野愛衣, 13=早見沙織, 14=雨宮天, 15=水瀬いのり
        // 16=石川由依, 17=鬼頭明里, 18=上田麗奈, 19=小林千晃, 20=村瀬歩

        // character_id の対応（CharacterSeeder の挿入順）
        // 1=エレン, 2=ミカサ, 3=リヴァイ, 4=キリト, 5=アスナ
        // 6=まどか, 7=ほむら, 8=マミ, 9=ヴァイオレット, 10=ここあ
        // 11=智乃, 12=リゼ, 13=炭治郎, 14=禰豆子, 15=ロイド
        // 16=ヨル, 17=アーニャ, 18=虎杖, 19=五条, 20=緑谷
        // 21=爆豪, 22=十香

        $casts = [
            ['voice_actor_id' => 6,  'character_id' => 1],  // 梶裕貴 → エレン
            ['voice_actor_id' => 16, 'character_id' => 2],  // 石川由依 → ミカサ
            ['voice_actor_id' => 1,  'character_id' => 3],  // 神谷浩史 → リヴァイ
            ['voice_actor_id' => 7,  'character_id' => 4],  // 中村悠一 → キリト
            ['voice_actor_id' => 3,  'character_id' => 5],  // 花澤香菜 → アスナ
            ['voice_actor_id' => 4,  'character_id' => 6],  // 悠木碧 → まどか
            ['voice_actor_id' => 12, 'character_id' => 7],  // 茅野愛衣 → ほむら
            ['voice_actor_id' => 11, 'character_id' => 8],  // 日笠陽子 → マミ
            ['voice_actor_id' => 13, 'character_id' => 9],  // 早見沙織 → ヴァイオレット
            ['voice_actor_id' => 14, 'character_id' => 10], // 雨宮天 → ここあ
            ['voice_actor_id' => 3,  'character_id' => 11], // 花澤香菜 → 智乃
            ['voice_actor_id' => 11, 'character_id' => 12], // 日笠陽子 → リゼ
            ['voice_actor_id' => 19, 'character_id' => 13], // 小林千晃 → 炭治郎
            ['voice_actor_id' => 17, 'character_id' => 14], // 鬼頭明里 → 禰豆子
            ['voice_actor_id' => 7,  'character_id' => 15], // 中村悠一 → ロイド
            ['voice_actor_id' => 13, 'character_id' => 16], // 早見沙織 → ヨル
            ['voice_actor_id' => 15, 'character_id' => 17], // 水瀬いのり → アーニャ
            ['voice_actor_id' => 20, 'character_id' => 18], // 村瀬歩 → 虎杖
            ['voice_actor_id' => 2,  'character_id' => 19], // 宮野真守 → 五条
            ['voice_actor_id' => 20, 'character_id' => 20], // 村瀬歩 → 緑谷
            ['voice_actor_id' => 8,  'character_id' => 21], // 小野大輔 → 爆豪
            ['voice_actor_id' => 9,  'character_id' => 22], // 釘宮理恵 → 十香
        ];

        $now = now();
        foreach ($casts as &$c) {
            $c['created_at'] = $now;
            $c['updated_at'] = $now;
        }

        DB::table('casts')->insert($casts);
    }
}
