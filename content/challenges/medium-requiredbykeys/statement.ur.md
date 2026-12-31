ایک جینرک `RequiredByKeys<T,  K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں لازمی ہوں۔ جب `K` نہ دیا جائے تو عام `Required<T>` کی طرح تمام پراپرٹیاں لازمی ہو جائیں۔

مثال کے طور پر

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
