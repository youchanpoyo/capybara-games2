# capybara-games2

[ゲームを開く](https://youchanpoyo.github.io/capybara-games2/) · [初期仕様 v0.2](docs/開発仕様書_v0.2.md) · [試遊調整表](docs/balance.md) · [検証報告](docs/qa.md) · [変更履歴](CHANGELOG.md)

黒い画面で花火のような弾幕を避け、最長生存時間を伸ばす縦画面向け弾幕回避ゲーム。Canvas 2D と Web Audio で動作します。画像・音源・外部ライブラリの追加取得はありません。

v0.4.1は360度の円形放射に特化した回避専用版です。[現行仕様と調整表](docs/balance.md)を初期仕様の戦闘・武器・強化・HUDより優先します。旧版のBESTと操作設定は引き継ぎます。

## 遊び方

- スマホを縦に持ち、白い円より下に指を置いてドラッグします。指を離すとその位置で止まります。別の場所に触れ直しても位置は飛びません。PCではマウスドラッグで操作できます。
- 敵や自動射撃はありません。弾の色のついた部分に当たるとハートを1個消費し、5秒間点滅して無敵になります。ライフが尽きると結果画面になります。
- 全周同時 → 奇数偶数 → 3分割 → 4分割 → 対角 → 市松 → 追いかけ → 拍子 → ランダム交互の順に5秒ずつ進みます。最後の0.3秒は発射を休み、残弾は流れ続けます。
- 発射方式と独立に36種類の模様を最初からシャッフルします。HUDには現在の発射方式と模様を表示します。回転方向も変化します。
- ライフは3個。5ウェーブごとに1個回復します。開始時の基準弾速は60で、10分後の102が上限です。
- 右上で一時停止します。中断中の「タイトルへ戻る」には確認があり、途中終了は記録対象外です。画面を離れた後は「再開」を押してください。
- 設定では上の4項目から対象を選び、色をタップします。プレビューを見ながら調整し「保存して戻る」を押します。初期設定に戻しても BEST は残ります。端末・ブラウザごとの保存で、保存が禁止されている場合はページを閉じるまで有効です。

## ローカル起動とテスト

リポジトリ直下で次を実行し、http://127.0.0.1:8123/ を開きます。ESモジュールを読み込むため HTTP 配信を使います。ビルド不要です。

```sh
python3 -m http.server 8123 --bind 127.0.0.1
```

以下は前版の検証手順です。v0.4.1の試遊公開では未実行で、旧弾幕を前提とするテストは更新が必要です。ロジック検証には Node.js 22 以降、画面検証には Python 3 と Playwright、Chromium が必要です。

```sh
node tests/game.test.mjs
node tests/routes.mjs
node tests/pace.mjs
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py http://127.0.0.1:8123/
```

画面テストは専用の一時プロファイルで実行します。引数にはサブディレクトリを含む配信 URL も指定できます。

## 構成と更新

- master.mjs の M.title で仮名を変更します。ロゴ用字形がない場合は通常の文字で表示します。バランスは調整表を参照してください。
- game.mjs は固定時間更新、geometry.mjs は形状と判定、render.mjs は描画、ui.mjs は入力・保存・画面・効果音を担当します。
- index.html をルートに置き、GitHub の Settings → Pages → Deploy from a branch の配信元は gh-pages と / (root) です。.nojekyll を含め、テスト済みの main を `git push origin main`、続いて `git push origin main:gh-pages` で反映し、Pages のビルド成功を確認してください。
- 更新時は必ず M.version を上げ、`node scripts/version.mjs` を実行してHTML、CSS参照と全モジュールの読み込みURLを同期します。`node scripts/version.mjs --check` とテストを通し、変更をまとめてコミットしてください。公開したら配信先から読み込んだ版とコミット内容を照合します。公開先でも上の画面テストを行います。


## 再読み込み

Safariで通常の再読み込みを行い、タイトル下部の版番号を確認します。公開直後はGitHub Pagesの配信切り替えに時間がかかる場合があります。サイトデータの消去はBESTと設定も消すので避けてください。

`python3 -m playwright install webkit chromium` の後、`python3 tests/reload.py` でキャッシュ有効時の版切り替えと保存データ維持を検証できます。
