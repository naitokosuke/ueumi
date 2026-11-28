# core

`spec/` を写した純粋な TypeScript

ゲームのルールと操作の状態機械を持つ

## 置くもの

- 盤面の幾何、プレイの状態遷移、配牌生成 (`spec/` と 1 対 1)
- `Session` (配牌、残り牌、選択中の牌、履歴) と `Action`、`reduce(session, action)`
- シード付きの乱数生成器

## 制約

- Vue、DOM、Node.js のいずれにも依存しない (Web 以外の view、たとえば TUI からも使えるようにする)
- 状態は不変の値にし、関数は副作用を持たない
- 座標は牌の半分を 1 とする論理座標で、ピクセルや CSS の値は持たない
- タイマーや時刻は持たない (必要なら view が `Action` に載せて渡す)
- 「クリア」「手詰まり」は保存せず、残り牌から導出する

## 強制の仕組み

- `tsconfig.core.json` は `lib` が `esnext` だけなので、DOM の型を使うと型エラーになる
- lint が `vue`、`node:*`、`src/game/`、`src/ui/` の import を error にする
