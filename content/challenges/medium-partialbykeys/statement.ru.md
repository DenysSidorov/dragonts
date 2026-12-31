Реализуйте обобщённый тип `PartialByKeys<T, K>`, который принимает два аргумента типа, `T` и `K`.

`K` задаёт набор свойств `T`, которые должны стать необязательными. Если `K` не передан, необязательными должны стать все свойства, как в обычном `Partial<T>`.

Например

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
