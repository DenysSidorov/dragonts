`CamelCase<T>` बनाएँ, जो `snake_case` स्ट्रिंग को `camelCase` में बदले।

उदाहरण के लिए

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```
