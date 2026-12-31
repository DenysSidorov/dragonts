`camelCase` یا `PascalCase` سٹرنگ کو `kebab-case` سے بدلیں۔

`FooBarBaz` -> `foo-bar-baz`

مثال کے طور پر

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
