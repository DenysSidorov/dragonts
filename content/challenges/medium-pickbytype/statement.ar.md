اختر من `T` مجموعة الخصائص التي يمكن إسناد نوعها إلى `U`.

على سبيل المثال

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
