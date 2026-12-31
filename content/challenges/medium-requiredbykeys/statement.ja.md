2 つの型引数 `T` と `K` を取るジェネリック型 `RequiredByKeys<T,  K>` を実装してください。

`K` は、`T` のプロパティのうち必須にするものを指定します。`K` が指定されない場合は、通常の `Required<T>` と同じように、すべてのプロパティを必須にします。

例

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
