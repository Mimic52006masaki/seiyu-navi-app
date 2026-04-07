<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WorkSeeder extends Seeder
{
    public function run(): void
    {
        $works = [
            ['title' => '進撃の巨人', 'title_kana' => 'しんげきのきょじん', 'year' => 2013],
            ['title' => 'ソードアート・オンライン', 'title_kana' => 'そーどあーとおんらいん', 'year' => 2012],
            ['title' => '魔法少女まどか☆マギカ', 'title_kana' => 'まほうしょうじょまどかまぎか', 'year' => 2011],
            ['title' => 'ヴァイオレット・エヴァーガーデン', 'title_kana' => 'ゔぁいおれっとえゔぁーがーでん', 'year' => 2018],
            ['title' => 'ご注文はうさぎですか？', 'title_kana' => 'ごちゅうもんはうさぎですか', 'year' => 2014],
            ['title' => '鬼滅の刃', 'title_kana' => 'きめつのやいば', 'year' => 2019],
            ['title' => 'SPY×FAMILY', 'title_kana' => 'すぱいふぁみりー', 'year' => 2022],
            ['title' => '呪術廻戦', 'title_kana' => 'じゅじゅつかいせん', 'year' => 2020],
            ['title' => '僕のヒーローアカデミア', 'title_kana' => 'ぼくのひーろーあかでみあ', 'year' => 2016],
            ['title' => 'デート・ア・ライブ', 'title_kana' => 'でーとあらいぶ', 'year' => 2013],
        ];

        $now = now();
        foreach ($works as &$w) {
            $w['created_at'] = $now;
            $w['updated_at'] = $now;
        }

        DB::table('works')->insert($works);
    }
}
