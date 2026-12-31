템플릿 문자열의 길이를 계산하는 타입 `LengthOfString<S>`를 구현하세요([298 - Length of String](https://tsch.js.org/298)과 같습니다):

```ts
type T0 = LengthOfString<"foo"> // 3
```

이 타입은 수백 글자 길이의 문자열을 지원해야 합니다(일반적인 재귀 계산은 TS의 재귀 호출 깊이에 제한을 받아 약 45글자까지만 지원합니다).
