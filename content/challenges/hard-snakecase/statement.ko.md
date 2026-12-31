**camelCase** 형식의 문자열을 **snake_case** 형식의 문자열로 바꾸는 제네릭 `SnakeCase<T>`를 만드세요.

몇 가지 예시:

```ts
type res1 = SnakeCase<"hello">; // => "hello"
type res2 = SnakeCase<"userName">; // => "user_name"
type res3 = SnakeCase<"getElementById">; // => "get_element_by_id"
```
