اختر من `T` مجموعة الخصائص التي لا يمكن إسناد نوعها إلى `U`.

على سبيل المثال

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
