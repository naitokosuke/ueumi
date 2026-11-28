# game

ゲームの Web 用 view

`src/core/` の `Session` を描き、`Action` を送る

## 置くもの

- `Session` を reactive に包む composable (`shallowRef` と `reduce` の薄い包み)
- 盤面、牌、牌の絵柄のコンポーネント
- 論理座標からピクセルへの変換、重なりの描画順
- タイマーなど Web 側だけの関心事

## 制約

- ルールの判定をここに書かない (`src/core/` を呼ぶ)
- 汎用のレトロ部品は `src/ui/` に置き、ここからは使うだけにする
