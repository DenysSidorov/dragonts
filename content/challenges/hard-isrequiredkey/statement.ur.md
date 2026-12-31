جینرک `IsRequiredKey<T, K>` بنائیں جو بتائے کہ `K` کیا `T` کی لازمی کلید ہے۔

مثال کے طور پر

```typescript
type A = IsRequiredKey<{ a: number, b?: string },'a'> // true
type B = IsRequiredKey<{ a: number, b?: string },'b'> // false
type C = IsRequiredKey<{ a: number, b?: string },'b' | 'a'> // false
```
