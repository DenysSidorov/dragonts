Implementa un genérico `RequiredByKeys<T,  K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser obligatorias. Si no se proporciona `K`, todas las propiedades deben ser obligatorias, igual que con el `Required<T>` normal.

Por ejemplo

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
