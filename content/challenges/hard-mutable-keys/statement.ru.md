Реализуйте продвинутый вспомогательный тип MutableKeys<T>, который собирает в объединение все изменяемые (не readonly) ключи.

Например:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
