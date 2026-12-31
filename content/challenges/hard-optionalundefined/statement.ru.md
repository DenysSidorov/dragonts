Реализуйте вспомогательный тип `OptionalUndefined<T, Props>`, который делает необязательными все свойства `T`, которые могут быть `undefined`. Кроме того, можно передать второй, необязательный, параметр `Props`, чтобы ограничить свойства, которые можно изменить.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
