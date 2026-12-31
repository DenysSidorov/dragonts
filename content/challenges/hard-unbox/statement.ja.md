配列、関数、Promise、タプルを「アンボックス」する型は、どうすれば作れるでしょうか？

例:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

ボーナス: 再帰的にできますか？

```typescript
Unbox<() => () => () => () => number> // number
```

ダブルボーナス: 再帰を制御できますか？

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
