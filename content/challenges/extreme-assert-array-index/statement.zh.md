有时我们想用传统的 `for` 循环和索引来遍历数组，但这时 TypeScript 完全不会检查我们是否在用真实的索引访问数组元素（没有超出数组长度），也不会检查我们是否误用了任意数字或另一个数组的索引（例如在嵌套循环中遍历矩阵或图时）：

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

你可以启用 [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) 选项（在 `tsconfig.json` 中），但这样每次访问数组元素时都要检查该元素是否存在，既啰嗦又不方便，何况在这样的 `for` 遍历中，我们确信索引不会超出数组长度：

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

请编写一个断言函数 `assertArrayIndex(array, key)`，它可用于任意 `array`（`key` 是任意的唯一字符串，用来在类型层面区分不同数组），并且只允许使用由特殊泛型 `Index<typeof array>` 从该数组得到的索引来访问其元素（此功能需要在 `tsconfig.json` 中启用 [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) 选项）：

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

用这样的索引访问时，必须保证数组中存在该元素；用其他任何索引访问时，则没有这种保证（元素可能不存在）：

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

不能对元组调用 `assertArrayIndex` 函数（因为元组元素的访问本来就有良好的类型）：

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

（关于所提 API 的更多设计考虑：[#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329)。）
