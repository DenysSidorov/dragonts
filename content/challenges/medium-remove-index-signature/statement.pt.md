Implemente `RemoveIndexSignature<T>`, que exclui a assinatura de índice dos tipos de objeto.

Por exemplo:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
