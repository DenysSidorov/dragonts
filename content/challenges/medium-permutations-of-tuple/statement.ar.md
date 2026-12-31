لديك نوع tuple عام `T extends unknown[]`، اكتب نوعًا يعطي كل تباديل `T` كاتحاد.

على سبيل المثال:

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
