Implementa el tipo integrado `Exclude<T, U>`

> Excluye de `T` los tipos que son asignables a `U`

Por ejemplo:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```
