Реализуйте продвинутый вспомогательный тип `GetRequired<T>`, который оставляет все обязательные поля

Например

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
