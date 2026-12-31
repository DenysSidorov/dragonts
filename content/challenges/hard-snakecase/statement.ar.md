أنشئ نوعًا عامًا `SnakeCase<T>` يأخذ سلسلة بتنسيق **camelCase** ويعيد سلسلة بتنسيق **snake_case**.

بعض الأمثلة:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
