Implémentez un générique `PartialByKeys<T, K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent devenir facultatives. Si `K` n’est pas fourni, toutes les propriétés doivent être facultatives, comme avec le `Partial<T>` normal.

Par exemple

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
