Fusionnez un nombre variable de types en un nouveau. Si des clés se recoupent, leurs valeurs doivent être réunies dans une union.

Par exemple :

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
