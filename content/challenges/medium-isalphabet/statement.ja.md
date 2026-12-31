与えられた文字がアルファベットかどうかを判断する。

```typescript
type isAlpha = IsAlphabet<'A'> // expected to be true
type isAlpha = IsAlphabet<'!'> // expected to be false
```
