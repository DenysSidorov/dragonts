نفّذ نسخة الأنواع من `Array.lastIndexOf`، حيث يأخذ `LastIndexOf<T, U>` مصفوفة `T` وأي `U` ويعيد فهرس آخر `U` في المصفوفة `T`

على سبيل المثال:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
