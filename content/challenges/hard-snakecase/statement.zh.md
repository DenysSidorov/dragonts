创建泛型 `SnakeCase<T>`，把 **camelCase** 格式的字符串转换为 **snake_case** 格式的字符串。

一些示例：

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
