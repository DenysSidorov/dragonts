একটি জেনেরিক `SnakeCase<T>` তৈরি করুন, যা **camelCase** বিন্যাসের স্ট্রিংকে **snake_case** বিন্যাসের স্ট্রিংয়ে বদলায়।

কয়েকটি উদাহরণ:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
