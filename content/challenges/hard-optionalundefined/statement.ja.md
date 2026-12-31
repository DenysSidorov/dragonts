`T` のプロパティのうち `undefined` になりうるものをすべて省略可能なプロパティに変えるユーティリティ型 `OptionalUndefined<T, Props>` を実装してください。さらに、省略可能な 2 つ目のジェネリクス `Props` を渡して、変更できるプロパティを制限できます。

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
