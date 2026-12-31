ایک جینرک `SnakeCase<T>` بنائیں جو **camelCase** فارمیٹ کی سٹرنگ لے اور **snake_case** فارمیٹ کی سٹرنگ لوٹائے۔

چند مثالیں:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
