Реализуйте обобщённый тип `RequiredByKeys<T,  K>`, который принимает два аргумента типа, `T` и `K`.

`K` задаёт набор свойств `T`, которые должны стать обязательными. Если `K` не передан, обязательными должны стать все свойства, как в обычном `Required<T>`.

Например

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
