نفّذ النوع العام `IsRequiredKey<T, K>` الذي يخبر هل `K` مفتاح مطلوب في `T`.

على سبيل المثال

```typescript
type A = IsRequiredKey<{ a: number, b?: string },'a'> // true
type B = IsRequiredKey<{ a: number, b?: string },'b'> // false
type C = IsRequiredKey<{ a: number, b?: string },'b' | 'a'> // false
```
