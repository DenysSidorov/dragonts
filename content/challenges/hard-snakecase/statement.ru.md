Создайте обобщённый тип `SnakeCase<T>`, который превращает строку в формате **camelCase** в строку в формате **snake_case**.

Несколько примеров:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
