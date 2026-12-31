Реализуйте продвинутый вспомогательный тип `GetOptional<T>`, который оставляет все необязательные поля

Например

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
