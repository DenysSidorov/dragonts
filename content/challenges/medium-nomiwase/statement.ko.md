`S`의 문자를 각각 최대 한 번씩 사용하는 문자열의 모든 조합을 반환하는 타입 `AllCombinations<S>`를 구현하세요.

예시:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
