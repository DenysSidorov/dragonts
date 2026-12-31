Crie um genérico `SnakeCase<T>` que transforma uma string em **camelCase** em uma string em **snake_case**.

Alguns exemplos:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
