Implemente um genérico `PartialByKeys<T, K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser opcionais. Quando `K` não é fornecido, todas as propriedades devem ser opcionais, assim como no `Partial<T>` normal.

Por exemplo

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
