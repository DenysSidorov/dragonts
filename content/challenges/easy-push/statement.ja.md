`Array.push`のジェネリックバージョンを実装します。

例えば：

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```
