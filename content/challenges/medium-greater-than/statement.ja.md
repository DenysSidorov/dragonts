この課題では、`T > U` のような型 `GreaterThan<T, U>` を実装してください

負の数を考慮する必要はありません。

例

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

幸運を祈ります！
