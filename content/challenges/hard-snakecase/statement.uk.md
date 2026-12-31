Створіть узагальнений тип `SnakeCase<T>`, який перетворює рядок у форматі **camelCase** на рядок у форматі **snake_case**.

Кілька прикладів:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
