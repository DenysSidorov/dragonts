Implémentez un générique `RequiredByKeys<T,  K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent devenir obligatoires. Si `K` n’est pas fourni, toutes les propriétés doivent être obligatoires, comme avec le `Required<T>` normal.

Par exemple

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
