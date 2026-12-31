Implemente o tipo utilitário `OptionalUndefined<T, Props>`, que transforma em opcionais todas as propriedades de `T` que podem ser `undefined`. Além disso, um segundo genérico opcional, `Props`, pode ser passado para limitar as propriedades que podem ser alteradas.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
