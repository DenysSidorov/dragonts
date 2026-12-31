Implementa un genérico `PartialByKeys<T, K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser opcionales. Si no se proporciona `K`, todas las propiedades deben ser opcionales, igual que con el `Partial<T>` normal.

Por ejemplo

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
