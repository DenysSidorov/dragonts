`GetMiddleElement` メソッドを実装して、配列の中央の要素を取得してください。結果は配列で表します

> 配列の長さが奇数の場合は、中央の要素を返す
> 配列の長さが偶数の場合は、中央の 2 つの要素を返す

例

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
