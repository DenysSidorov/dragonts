2 つの型引数 `T` と `K` を取るジェネリック型 `PartialByKeys<T, K>` を実装してください。

`K` は、`T` のプロパティのうち省略可能にするものを指定します。`K` が指定されない場合は、通常の `Partial<T>` と同じように、すべてのプロパティを省略可能にします。

例

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
