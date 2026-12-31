نفّذ نسخة الأنواع من `_.flip` في lodash.

يتطلب النوع `FlipArguments<T>` نوع دالة `T` ويعيد نوع دالة جديدًا له نوع الإرجاع نفسه في T لكن بمعاملات معكوسة.

على سبيل المثال:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
