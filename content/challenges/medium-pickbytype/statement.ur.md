`T` سے وہ پراپرٹیاں چنیں جن کا ٹائپ `U` کو تفویض کیا جا سکتا ہے۔

مثال کے طور پر

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
