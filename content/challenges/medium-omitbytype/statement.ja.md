`T` から、型が `U` に代入できないプロパティの集合を選び出してください。

例

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
