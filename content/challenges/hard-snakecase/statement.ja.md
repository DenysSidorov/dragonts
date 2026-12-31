**camelCase** 形式の文字列を **snake_case** 形式の文字列に変換するジェネリック型 `SnakeCase<T>` を作成してください。

いくつかの例:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
