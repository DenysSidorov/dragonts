Array.indexOf의 타입 버전을 구현하세요. indexOf<T, U>는 배열 T와 임의의 U를 받아 배열 T에서 첫 번째 U의 인덱스를 반환합니다.

```ts
type Res = IndexOf<[1, 2, 3], 2>; // expected to be 1
type Res1 = IndexOf<[2,6, 3,8,4,1,7, 3,9], 3>; // expected to be 2
type Res2 = IndexOf<[0, 0, 0], 2>; // expected to be -1
```
