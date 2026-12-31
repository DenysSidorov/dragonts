Реалізуйте просунутий допоміжний тип `RequiredKeys<T>`, який збирає в об’єднання всі обов’язкові ключі.

Наприклад

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
