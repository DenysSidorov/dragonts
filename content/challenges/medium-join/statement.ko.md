Array.join의 타입 버전을 구현하세요. Join<T, U>는 배열 T와 문자열 또는 숫자 U를 받아, 배열 T를 U로 이어 붙여 반환합니다.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```
