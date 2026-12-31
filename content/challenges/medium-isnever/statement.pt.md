Implemente um tipo IsNever que recebe um tipo `T`. Se o tipo se resolver em `never`, retorne `true`; caso contrário, `false`.

Por exemplo:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
