배열을 순회할 때 인덱스를 쓰는 오래된 `for` 반복문을 사용하고 싶을 때가 있습니다. 하지만 이 경우 TypeScript는 우리가 실제 인덱스로(배열 길이를 넘지 않게) 요소에 접근하는지, 임의의 숫자나 다른 배열의 인덱스를 쓰고 있지는 않은지(행렬이나 그래프를 순회하는 중첩 반복문 등) 전혀 검사하지 않습니다:

```ts
const matrix = [
    [3, 4],
    [5, 6],
    [7, 8],
];

// This example contains no type errors when the noUncheckedIndexedAccess option is off.
for (let i = 0; i < matrix.length; i += 1) {
    const columns: number[] = matrix[i];

    for (let j = 0; j < columns.length; j += 1) {
        const current: number = columns[i]; // oops! i instead of j

        console.log(
            current.toFixed(), // TypeError: Cannot read property 'toFixed' of undefined
        );
    }
}
```

`tsconfig.json`에서 [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) 옵션을 켤 수도 있지만, 그러면 배열 요소에 접근할 때마다 그 요소가 존재하는지 확인해야 합니다. 이런 `for` 순회에서는 인덱스가 배열 길이를 넘지 않는다고 확신할 수 있으므로 장황하고 불편합니다:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

어떤 `array`에도 적용할 수 있는 단언 함수 `assertArrayIndex(array, key)`를 작성하세요(`key`는 타입 수준에서 배열을 구분하기 위한 임의의 고유 문자열입니다). 이 함수는 특별한 제네릭 타입 `Index<typeof array>`로 해당 배열에서 얻은 인덱스로만 배열 요소에 접근할 수 있게 해야 합니다(이 기능을 쓰려면 `tsconfig.json`에서 [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) 옵션을 켜야 합니다):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

이런 인덱스로 접근할 때는 배열에 요소가 존재한다는 것이 보장되어야 하며, 다른 인덱스로 접근할 때는 그런 보장이 없습니다(요소가 없을 수 있습니다):

```ts
const matrix = [
    [3, 4],
    [5, 6],
    [7, 8],
];

assertArrayIndex(matrix, 'rows');

let sum = 0;

for (let i = 0 as Index<typeof matrix>; i < matrix.length; i += 1) {
    const columns: number[] = matrix[i];

    // @ts-expect-error: number | undefined in not assignable to number
    const x: number[] = matrix[0];

    assertArrayIndex(columns, 'columns');

    for (let j = 0 as Index<typeof columns>; j < columns.length; j += 1) {
        sum += columns[j];

        // @ts-expect-error: number | undefined in not assignable to number
        const y: number = columns[i];

        // @ts-expect-error: number | undefined in not assignable to number
        const z: number = columns[0];

        // @ts-expect-error: number[] | undefined in not assignable to number[]
        const u: number[] = matrix[j];
    }
}
```

`assertArrayIndex` 함수는 튜플에 대해 호출할 수 없습니다(튜플은 요소 접근이 이미 잘 타입 지정되어 있기 때문입니다):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(제안된 API에 대한 추가 설계 고려 사항: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
