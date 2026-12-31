주어진 두 타입이 같은지를 불리언으로 반환하는 동등 연산자를 구현하세요.

예시:

```ts
type X1 = 1
type Y1 = 1
type T1 = IsEqual<X1, Y1> // expected to be true

type X2 = 1
type Y2 = 2
type T2 = IsEqual<X2, Y2> // expected to be false
```
