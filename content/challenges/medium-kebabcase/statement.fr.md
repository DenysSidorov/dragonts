Convertissez une chaîne `camelCase` ou `PascalCase` en `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Par exemple

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
