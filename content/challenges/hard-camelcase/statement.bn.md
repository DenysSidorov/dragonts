`CamelCase<T>` তৈরি করুন, যা `snake_case` স্ট্রিংকে `camelCase`-এ রূপান্তর করে।

উদাহরণস্বরূপ

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```
