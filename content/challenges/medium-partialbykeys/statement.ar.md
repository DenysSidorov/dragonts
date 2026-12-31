نفّذ نوعًا عامًا `PartialByKeys<T, K>` يأخذ وسيطي نوع `T` و `K`.

يحدد `K` مجموعة خصائص `T` التي يجب جعلها اختيارية. عند عدم توفير `K` يجب جعل كل الخصائص اختيارية كما في `Partial<T>` العادي.

على سبيل المثال

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
