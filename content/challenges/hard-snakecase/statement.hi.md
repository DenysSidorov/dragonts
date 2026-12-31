एक जेनेरिक `SnakeCase<T>` बनाएँ, जो **camelCase** वाली स्ट्रिंग को **snake_case** वाली स्ट्रिंग में बदले।

कुछ उदाहरण:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
