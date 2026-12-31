نفّذ النوع المساعد `OptionalUndefined<T, Props>` الذي يجعل كل خصائص `T` التي يمكن أن تكون `undefined` اختيارية. إضافة إلى ذلك، يمكن تمرير نوع عام ثانٍ اختياري `Props` لتقييد الخصائص التي يمكن تعديلها.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
