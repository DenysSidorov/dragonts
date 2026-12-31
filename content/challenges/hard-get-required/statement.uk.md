Реалізуйте просунутий допоміжний тип `GetRequired<T>`, який залишає всі обов’язкові поля

Наприклад

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
