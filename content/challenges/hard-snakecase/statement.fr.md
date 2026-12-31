Créez un générique `SnakeCase<T>` qui convertit une chaîne en **camelCase** en une chaîne en **snake_case**.

Quelques exemples :

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
