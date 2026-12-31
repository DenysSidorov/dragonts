Una um número variável de tipos em um novo tipo. Se as chaves coincidirem, seus valores devem ser reunidos em uma união.

Por exemplo:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
