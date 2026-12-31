حوّل سلسلة `camelCase` أو `PascalCase` إلى `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

على سبيل المثال

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
