JavaScript의 `Array.slice` 함수를 타입 시스템에서 구현하세요. `Slice<Arr, Start, End>`는 세 인수를 받습니다. 결과는 `Arr`의 인덱스 `Start`부터 `End`까지의 부분 배열이어야 합니다. 음수 인덱스는 끝에서부터 셉니다.

예시

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
