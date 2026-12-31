Реалізуйте допоміжний тип `OptionalUndefined<T, Props>`, який робить необов’язковими всі властивості `T`, що можуть бути `undefined`. Крім того, можна передати другий, необов’язковий, параметр `Props`, щоб обмежити властивості, які можна змінити.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
