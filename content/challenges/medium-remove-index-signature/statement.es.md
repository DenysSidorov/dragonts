Implementa `RemoveIndexSignature<T>`, que excluye la firma de índice de los tipos objeto.

Por ejemplo:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
