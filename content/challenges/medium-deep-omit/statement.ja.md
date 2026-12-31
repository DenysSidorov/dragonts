ユーティリティ型 [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys) に似た型 `DeepOmit` を実装してください。この型は 2 つの引数を取ります。

例:

```ts
type obj = {
  person: {
    name: string;
    age: {
      value: number
    }
  }
}

type test1 = DeepOmit<obj, 'person'>    // {}
type test2 = DeepOmit<obj, 'person.name'> // { person: { age: { value: number } } }
type test3 = DeepOmit<obj, 'name'> // { person: { name: string; age: { value: number } } }
type test4 = DeepOmit<obj, 'person.age.value'> // { person: { name: string; age: {} } }
```
