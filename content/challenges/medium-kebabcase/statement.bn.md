`camelCase` বা `PascalCase` স্ট্রিংকে `kebab-case`-এ বদলান।

`FooBarBaz` -> `foo-bar-baz`

উদাহরণস্বরূপ

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
