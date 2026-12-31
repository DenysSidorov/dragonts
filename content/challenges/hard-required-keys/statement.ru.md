Реализуйте продвинутый вспомогательный тип `RequiredKeys<T>`, который собирает в объединение все обязательные ключи.

Например

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
