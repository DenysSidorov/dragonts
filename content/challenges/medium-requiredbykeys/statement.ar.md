نفّذ نوعًا عامًا `RequiredByKeys<T,  K>` يأخذ وسيطي نوع `T` و `K`.

يحدد `K` مجموعة خصائص `T` التي يجب جعلها مطلوبة. عند عدم توفير `K` يجب جعل كل الخصائص مطلوبة كما في `Required<T>` العادي.

على سبيل المثال

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
