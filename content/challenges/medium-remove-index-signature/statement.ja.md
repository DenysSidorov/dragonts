オブジェクト型からインデックスシグネチャを除外する `RemoveIndexSignature<T>` を実装してください。

例:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
