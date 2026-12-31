Дано узагальнений кортеж `T extends unknown[]`. Напишіть тип, який утворює всі перестановки `T` у вигляді об’єднання.

Наприклад:

```ts
PermutationsOfTuple<[1, number, unknown]>
// Should return:
// | [1, number, unknown]
// | [1, unknown, number]
// | [number, 1, unknown]
// | [unknown, 1, number]
// | [number, unknown, 1]
// | [unknown, number ,1]
```
