Convierte una cadena en `camelCase` o `PascalCase` a `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Por ejemplo

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
