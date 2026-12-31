نفّذ `CamelCase<T>` الذي يحوّل سلسلة من `snake_case` إلى `camelCase`.

على سبيل المثال

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```
