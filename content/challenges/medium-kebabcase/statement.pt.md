Converta uma string em `camelCase` ou `PascalCase` para `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Por exemplo

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
