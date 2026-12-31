配列を走査するために、インデックスを使った昔ながらの `for` ループを使いたいことがあります。しかしその場合、TypeScript は、配列の実際のインデックス（配列の長さを超えないもの）で要素にアクセスしているか、任意の数値や別の配列のインデックスを使っていないか（行列やグラフを走査するネストしたループなど）を一切チェックしません:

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

（`tsconfig.json` で）[noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) オプションを有効にすることもできますが、そうすると配列の要素にアクセスするたびに、その要素が存在するかを確認する必要があります。このような `for` による走査ではインデックスが配列の長さを超えないことは確実なので、冗長で不便です:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

任意の `array` に適用できるアサーション関数 `assertArrayIndex(array, key)` を書いてください（`key` は型レベルで配列を区別するための、任意の一意な文字列です）。この関数は、特別なジェネリック型 `Index<typeof array>` によってその配列から得たインデックスでのみ、配列の要素にアクセスできるようにします（この機能には `tsconfig.json` で [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) オプションを有効にする必要があります）:

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

このインデックスでアクセスするときは、配列に要素が存在することが保証されなければなりません。それ以外のインデックスでアクセスするときは、その保証はありません（要素が存在しない可能性があります）:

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

`assertArrayIndex` 関数はタプルに対しては呼び出せません（タプルでは要素へのアクセスがすでに適切に型付けされているためです）:

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

（提案する API の設計に関する補足: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329)）
