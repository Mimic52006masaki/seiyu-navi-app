<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class VoiceActorSeeder extends Seeder
{
    public function run(): void
    {
        $voiceActors = [
            ['name' => '神谷浩史', 'name_kana' => 'かみやひろし'],
            ['name' => '宮野真守', 'name_kana' => 'みやのまもる'],
            ['name' => '花澤香菜', 'name_kana' => 'はなざわかな'],
            ['name' => '悠木碧', 'name_kana' => 'ゆうきあおい'],
            ['name' => '坂本真綾', 'name_kana' => 'さかもとまあや'],
            ['name' => '梶裕貴', 'name_kana' => 'かじゆうき'],
            ['name' => '中村悠一', 'name_kana' => 'なかむらゆういち'],
            ['name' => '小野大輔', 'name_kana' => 'おのだいすけ'],
            ['name' => '釘宮理恵', 'name_kana' => 'くぎみやりえ'],
            ['name' => '平野綾', 'name_kana' => 'ひらのあや'],
            ['name' => '日笠陽子', 'name_kana' => 'ひかさようこ'],
            ['name' => '茅野愛衣', 'name_kana' => 'かやのあい'],
            ['name' => '早見沙織', 'name_kana' => 'はやみさおり'],
            ['name' => '雨宮天', 'name_kana' => 'あまみやそら'],
            ['name' => '水瀬いのり', 'name_kana' => 'みなせいのり'],
            ['name' => '石川由依', 'name_kana' => 'いしかわゆい'],
            ['name' => '鬼頭明里', 'name_kana' => 'きとうあかり'],
            ['name' => '上田麗奈', 'name_kana' => 'うえだれいな'],
            ['name' => '小林千晃', 'name_kana' => 'こばやしちあき'],
            ['name' => '村瀬歩', 'name_kana' => 'むらせあゆむ'],
        ];

        $now = now();
        foreach ($voiceActors as &$va) {
            $va['created_at'] = $now;
            $va['updated_at'] = $now;
        }

        DB::table('voice_actors')->insert($voiceActors);
    }
}
