数値 `T` を受け取り、対応する[フィボナッチ数](https://en.wikipedia.org/wiki/Fibonacci_number)を返すジェネリック型 `Fibonacci<T>` を実装してください。

数列は次のように始まります: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

例

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```
