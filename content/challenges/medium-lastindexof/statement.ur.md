`Array.lastIndexOf` کا ٹائپ ورژن بنائیں۔ `LastIndexOf<T, U>` ایرے `T` اور کوئی بھی `U` لیتا ہے اور ایرے `T` میں آخری `U` کا انڈیکس لوٹاتا ہے

مثال کے طور پر:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
