Implémentez un type IsNever qui prend un type `T`. Si le type se résout en `never`, renvoyez `true`, sinon `false`.

Par exemple :

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
