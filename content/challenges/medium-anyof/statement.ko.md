Python의 `any`와 같은 함수를 타입 시스템에서 구현하세요. 이 타입은 배열을 받아, 배열의 요소 중 하나라도 참이면 `true`를 반환합니다. 배열이 비어 있으면 `false`를 반환합니다.

예시:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
