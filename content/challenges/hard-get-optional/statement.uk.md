Реалізуйте просунутий допоміжний тип `GetOptional<T>`, який залишає всі необов’язкові поля

Наприклад

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
