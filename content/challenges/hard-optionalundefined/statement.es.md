Implementa el tipo de utilidad `OptionalUndefined<T, Props>`, que convierte en opcionales todas las propiedades de `T` que pueden ser `undefined`. Además, se puede pasar un segundo genérico opcional, `Props`, para limitar las propiedades que se pueden modificar.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
