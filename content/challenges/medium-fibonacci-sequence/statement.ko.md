숫자 `T`를 받아 해당하는 [피보나치 수](https://en.wikipedia.org/wiki/Fibonacci_number)를 반환하는 제네릭 `Fibonacci<T>`를 구현하세요.

수열은 다음과 같이 시작합니다: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

예시

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```
