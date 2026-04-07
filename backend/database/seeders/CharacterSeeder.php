<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CharacterSeeder extends Seeder
{
    public function run(): void
    {
        // work_id は WorkSeeder の挿入順に対応
        // 1=進撃の巨人, 2=SAO, 3=まどマギ, 4=ヴァイオレット, 5=ごちうさ
        // 6=鬼滅, 7=SPY×FAMILY, 8=呪術廻戦, 9=ヒロアカ, 10=デートアライブ

        $characters = [
            // 進撃の巨人 (work_id=1)
            ['name' => 'エレン・イェーガー', 'name_kana' => 'えれんいぇーがー', 'work_id' => 1],
            ['name' => 'ミカサ・アッカーマン', 'name_kana' => 'みかさあっかーまん', 'work_id' => 1],
            ['name' => 'リヴァイ', 'name_kana' => 'りう゛ぁい', 'work_id' => 1],

            // ソードアート・オンライン (work_id=2)
            ['name' => 'キリト', 'name_kana' => 'きりと', 'work_id' => 2],
            ['name' => 'アスナ', 'name_kana' => 'あすな', 'work_id' => 2],

            // 魔法少女まどか☆マギカ (work_id=3)
            ['name' => '鹿目まどか', 'name_kana' => 'かなめまどか', 'work_id' => 3],
            ['name' => '暁美ほむら', 'name_kana' => 'あけみほむら', 'work_id' => 3],
            ['name' => '巴マミ', 'name_kana' => 'ともえまみ', 'work_id' => 3],

            // ヴァイオレット・エヴァーガーデン (work_id=4)
            ['name' => 'ヴァイオレット・エヴァーガーデン', 'name_kana' => 'ゔぁいおれっとえゔぁーがーでん', 'work_id' => 4],

            // ご注文はうさぎですか？ (work_id=5)
            ['name' => '保登心愛', 'name_kana' => 'ほとここあ', 'work_id' => 5],
            ['name' => '香風智乃', 'name_kana' => 'かふうちの', 'work_id' => 5],
            ['name' => 'リゼ', 'name_kana' => 'りぜ', 'work_id' => 5],

            // 鬼滅の刃 (work_id=6)
            ['name' => '竈門炭治郎', 'name_kana' => 'かまどたんじろう', 'work_id' => 6],
            ['name' => '竈門禰豆子', 'name_kana' => 'かまどねずこ', 'work_id' => 6],

            // SPY×FAMILY (work_id=7)
            ['name' => 'ロイド・フォージャー', 'name_kana' => 'ろいどふぉーじゃー', 'work_id' => 7],
            ['name' => 'ヨル・フォージャー', 'name_kana' => 'よるふぉーじゃー', 'work_id' => 7],
            ['name' => 'アーニャ・フォージャー', 'name_kana' => 'あーにゃふぉーじゃー', 'work_id' => 7],

            // 呪術廻戦 (work_id=8)
            ['name' => '虎杖悠仁', 'name_kana' => 'いたどりゆうじ', 'work_id' => 8],
            ['name' => '五条悟', 'name_kana' => 'ごじょうさとる', 'work_id' => 8],

            // 僕のヒーローアカデミア (work_id=9)
            ['name' => '緑谷出久', 'name_kana' => 'みどりやいずく', 'work_id' => 9],
            ['name' => '爆豪勝己', 'name_kana' => 'ばくごうかつき', 'work_id' => 9],

            // デート・ア・ライブ (work_id=10)
            ['name' => '夜刀神十香', 'name_kana' => 'やとがみとおか', 'work_id' => 10],
        ];

        $now = now();
        foreach ($characters as &$c) {
            $c['created_at'] = $now;
            $c['updated_at'] = $now;
        }

        DB::table('characters')->insert($characters);
    }
}
