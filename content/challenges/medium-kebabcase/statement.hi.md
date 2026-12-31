`camelCase` या `PascalCase` स्ट्रिंग को `kebab-case` में बदलें।

`FooBarBaz` -> `foo-bar-baz`

उदाहरण के लिए

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```
