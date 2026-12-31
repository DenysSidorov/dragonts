**이 문제는 [476 - Sum](https://tsch.js.org/476)에서 이어집니다. 먼저 그 문제를 끝낸 뒤 그 코드를 수정해 시작하는 것을 권합니다.**

음이 아닌 두 정수를 곱해 그 곱을 문자열로 반환하는 타입 `Multiply<A, B>`를 구현하세요. 숫자는 string, number, bigint로 지정할 수 있습니다.

예를 들어,

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```
