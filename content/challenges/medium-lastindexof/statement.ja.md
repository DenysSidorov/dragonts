`Array.lastIndexOf` の型バージョンを実装してください。`LastIndexOf<T, U>` は配列 `T` と任意の `U` を受け取り、配列 `T` の中で最後の `U` のインデックスを返します

例:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
