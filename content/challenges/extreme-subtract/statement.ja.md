BuildTuple を使って、JavaScript の ` - ` にあたる型 Subtraction を実装してください。

引かれる数が引く数より小さい場合は `never` にしてください。

これは簡単なバージョンです。

例

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
