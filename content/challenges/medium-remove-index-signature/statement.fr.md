Implémentez `RemoveIndexSignature<T>`, qui exclut la signature d’index des types objet.

Par exemple :

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
