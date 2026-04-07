<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

#[Signature('app:import-csv')]
#[Description('Import CSV data from 声優データベース spreadsheet')]
class ImportCsvData extends Command
{
    public function handle(): void
    {
        $csvDir = '/Applications/MAMP/htdocs/seiyu-navi-app/';

        $files = [
            'voice_actors' => $csvDir . '声優データベース - voice_actors.csv',
            'works'        => $csvDir . '声優データベース - works.csv',
            'characters'   => $csvDir . '声優データベース - characters.csv',
            'casts'        => $csvDir . '声優データベース - casts.csv',
        ];

        foreach ($files as $key => $path) {
            if (!file_exists($path)) {
                $this->error("File not found: {$path}");
                return;
            }
        }

        $this->info('CSVファイルを確認しました。DBをリセットして投入します...');

        // DBリセット
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        DB::table('casts')->truncate();
        DB::table('characters')->truncate();
        DB::table('works')->truncate();
        DB::table('voice_actors')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1');

        $now = now();

        // voice_actors
        $this->info('声優データをインポート中...');
        $count = 0;
        foreach ($this->readCsv($files['voice_actors']) as $row) {
            if (empty($row['name'])) continue;
            DB::table('voice_actors')->insert([
                'id'         => (int)$row['id'],
                'name'       => trim($row['name']),
                'name_kana'  => trim($row['name_kana']),
                'image_url'  => null, // image_url列は代表作情報のためスキップ
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $count++;
        }
        $this->info("  → {$count}件投入");

        // works
        $this->info('作品データをインポート中...');
        $count = 0;
        foreach ($this->readCsv($files['works']) as $row) {
            if (empty($row['title'])) continue;
            DB::table('works')->insert([
                'id'         => (int)$row['id'],
                'title'      => trim($row['title']),
                'title_kana' => trim($row['title_kana']),
                'year'       => !empty($row['year']) ? (int)$row['year'] : null,
                'image_url'  => !empty($row['image_url']) ? trim($row['image_url']) : null,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $count++;
        }
        $this->info("  → {$count}件投入");

        // characters
        $this->info('キャラクターデータをインポート中...');
        $count = 0;
        foreach ($this->readCsv($files['characters']) as $row) {
            if (empty($row['name'])) continue;
            DB::table('characters')->insert([
                'id'         => (int)$row['id'],
                'name'       => trim($row['name']),
                'name_kana'  => trim($row['name_kana']),
                'work_id'    => (int)$row['work_id'],
                'image_url'  => !empty($row['image_url']) ? trim($row['image_url']) : null,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $count++;
        }
        $this->info("  → {$count}件投入");

        // casts
        $this->info('キャストデータをインポート中...');
        $count = 0;
        $skipped = 0;
        foreach ($this->readCsv($files['casts']) as $row) {
            if (empty($row['voice_actor_id']) || empty($row['character_id'])) continue;

            $vaId  = (int)$row['voice_actor_id'];
            $charId = (int)$row['character_id'];

            // 参照先が存在するか確認
            $vaExists   = DB::table('voice_actors')->where('id', $vaId)->exists();
            $charExists = DB::table('characters')->where('id', $charId)->exists();

            if (!$vaExists || !$charExists) {
                $this->warn("  スキップ (cast id={$row['id']}): voice_actor_id={$vaId}, character_id={$charId}");
                $skipped++;
                continue;
            }

            // 重複チェック
            $exists = DB::table('casts')
                ->where('voice_actor_id', $vaId)
                ->where('character_id', $charId)
                ->exists();
            if ($exists) {
                $skipped++;
                continue;
            }

            DB::table('casts')->insert([
                'id'             => (int)$row['id'],
                'voice_actor_id' => $vaId,
                'character_id'   => $charId,
                'created_at'     => $now,
                'updated_at'     => $now,
            ]);
            $count++;
        }
        $this->info("  → {$count}件投入（スキップ: {$skipped}件）");

        $this->info('インポート完了！');
    }

    private function readCsv(string $path): array
    {
        $rows = [];
        $handle = fopen($path, 'r');
        $headers = null;

        while (($line = fgetcsv($handle)) !== false) {
            if ($headers === null) {
                $headers = array_map('trim', $line);
                continue;
            }
            // 列数を合わせる
            while (count($line) < count($headers)) {
                $line[] = '';
            }
            $rows[] = array_combine($headers, $line);
        }

        fclose($handle);
        return $rows;
    }
}
