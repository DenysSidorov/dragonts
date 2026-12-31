Іноді для обходу масиву хочеться використати старий добрий цикл `for` з індексом, але в цьому разі TypeScript ніяк не перевіряє, що ми звертаємося до елементів за реальним індексом (який не виходить за довжину масиву) і що ми не використовуємо як індекс довільне число або індекс іншого масиву (у вкладених циклах, для обходу матриць чи графів):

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

Можна ввімкнути опцію [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (у `tsconfig.json`), але тоді за кожного звернення до елемента масиву доведеться перевіряти, що він існує. Це багатослівно й незручно, тим паче що в такому циклі `for` ми впевнені, що індекс не перевищує довжину масиву:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

Напишіть функцію-твердження `assertArrayIndex(array, key)`, яку можна застосувати до будь-якого `array` (з довільним унікальним рядком `key`, потрібним, щоб розрізняти масиви на рівні типів) і яка дозволяє звертатися до елементів цього масиву лише за індексом, отриманим із нього спеціальним узагальненим типом `Index<typeof array>` (для цього потрібно ввімкнути опцію [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) у `tsconfig.json`):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

За звернення за таким індексом має бути гарантовано, що елемент у масиві існує, а за звернення за будь-якими іншими індексами такої гарантії немає (елемента може не бути):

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

Функцію `assertArrayIndex` не можна викликати для кортежів (бо доступ до їхніх елементів уже добре типізовано):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(Додаткові міркування щодо дизайну запропонованого API: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
