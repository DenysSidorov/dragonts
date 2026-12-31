Иногда для обхода массива хочется взять старый добрый цикл `for` с индексом, но в этом случае TypeScript никак не проверяет, что мы обращаемся к элементам по реальному индексу (не выходящему за длину массива) и что мы не используем в качестве индекса произвольное число или индекс другого массива (во вложенных циклах, при обходе матриц или графов):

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

Можно включить опцию [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (в `tsconfig.json`), но тогда при каждом обращении к элементу массива придётся проверять, что он существует. Это многословно и неудобно, тем более что при таком обходе циклом `for` мы уверены, что индекс не превышает длину массива:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

Напишите функцию-утверждение `assertArrayIndex(array, key)`, которую можно применить к любому `array` (с произвольной уникальной строкой `key`, нужной, чтобы различать массивы на уровне типов) и которая разрешает обращаться к элементам этого массива только по индексу, полученному из него с помощью специального обобщённого типа `Index<typeof array>` (для этого нужно включить опцию [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) в `tsconfig.json`):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

При обращении по такому индексу должно быть гарантировано, что элемент в массиве существует, а при обращении по любым другим индексам такой гарантии нет (элемента может не быть):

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

Функцию `assertArrayIndex` нельзя вызывать для кортежей (доступ к их элементам и так хорошо типизирован):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(Дополнительные соображения о дизайне предложенного API: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
