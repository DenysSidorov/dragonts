Crea un genérico `SnakeCase<T>` que convierta una cadena en **camelCase** en una cadena en **snake_case**.

Algunos ejemplos:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
