`T` سے وہ پراپرٹیاں چنیں جن کا ٹائپ `U` کو تفویض نہیں کیا جا سکتا۔

مثال کے طور پر

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
