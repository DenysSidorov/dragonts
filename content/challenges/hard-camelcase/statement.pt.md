Implemente `CamelCase<T>`, que converte uma string `snake_case` em `camelCase`.

Por exemplo

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```
