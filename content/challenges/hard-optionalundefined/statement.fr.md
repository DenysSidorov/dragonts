Implémentez le type utilitaire `OptionalUndefined<T, Props>`, qui rend facultatives toutes les propriétés de `T` pouvant être `undefined`. Un second générique facultatif, `Props`, peut aussi être passé pour limiter les propriétés à modifier.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
