实现工具类型 `OptionalUndefined<T, Props>`，把 `T` 中所有可能为 `undefined` 的属性变为可选属性。此外，还可以传入第二个可选的泛型 `Props`，用来限制可以被修改的属性。

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
