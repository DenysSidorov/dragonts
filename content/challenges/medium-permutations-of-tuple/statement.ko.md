제네릭 튜플 타입 `T extends unknown[]`이 주어지면, `T`의 모든 순열을 유니언으로 만드는 타입을 작성하세요.

예시:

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
