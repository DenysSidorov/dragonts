ایک جینرک `PartialByKeys<T, K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں اختیاری ہوں۔ جب `K` نہ دیا جائے تو عام `Partial<T>` کی طرح تمام پراپرٹیاں اختیاری ہو جائیں۔

مثال کے طور پر

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
