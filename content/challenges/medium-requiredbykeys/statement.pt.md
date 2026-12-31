Implemente um genérico `RequiredByKeys<T,  K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser obrigatórias. Quando `K` não é fornecido, todas as propriedades devem ser obrigatórias, assim como no `Required<T>` normal.

Por exemplo

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
