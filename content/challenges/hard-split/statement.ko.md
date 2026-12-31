잘 알려진 `split()` 메서드는 구분자를 찾아 문자열을 부분 문자열의 배열로 나누고 새 배열을 반환합니다. 이 문제의 목표는 구분자로 문자열을 나누는 것입니다. 단, 타입 시스템에서요!

예시:

```ts
type result = Split<'Hi! How are you?', ' '>  // should be ['Hi!', 'How', 'are', 'you?']
```
