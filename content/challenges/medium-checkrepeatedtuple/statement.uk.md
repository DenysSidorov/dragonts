Реалізуйте тип `CheckRepeatedChars<T>`, який повертає, чи містить тип `T` члени, що повторюються

Наприклад:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```
