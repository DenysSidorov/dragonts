JavaScript の `Array.slice` 関数を型システムで実装してください。`Slice<Arr, Start, End>` は 3 つの引数を取ります。出力は `Arr` のインデックス `Start` から `End` までの部分配列です。負のインデックスは末尾から数えます。

例

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
