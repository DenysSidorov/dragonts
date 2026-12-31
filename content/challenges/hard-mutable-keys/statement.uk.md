Реалізуйте просунутий допоміжний тип MutableKeys<T>, який збирає в об’єднання всі змінювані (не readonly) ключі.

Наприклад:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
