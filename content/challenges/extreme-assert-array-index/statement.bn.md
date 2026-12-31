কখনও কখনও অ্যারে ধরে এগোতে আমরা ইনডেক্সসহ পুরোনো `for` লুপ ব্যবহার করতে চাই। কিন্তু তখন TypeScript একেবারেই যাচাই করে না যে আমরা অ্যারের উপাদান তার আসল ইনডেক্স দিয়ে (অ্যারের দৈর্ঘ্য না ছাড়িয়ে) পড়ছি কি না, কিংবা ইনডেক্স হিসেবে যেকোনো একটি সংখ্যা বা অন্য অ্যারের ইনডেক্স দিচ্ছি কি না (ম্যাট্রিক্স বা গ্রাফ ধরে এগোনোর নেস্টেড লুপে):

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

আপনি (`tsconfig.json`-এ) [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) অপশন চালু করতে পারেন। কিন্তু তখন অ্যারের উপাদান পড়ার সময় প্রতিবার যাচাই করতে হবে যে উপাদানটি আছে। এটি কিছুটা দীর্ঘ ও অসুবিধাজনক, বিশেষ করে যখন এমন `for` লুপে আমরা নিশ্চিত যে ইনডেক্স অ্যারের দৈর্ঘ্য ছাড়ায় না:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

একটি অ্যাসারশন ফাংশন `assertArrayIndex(array, key)` লিখুন, যা যেকোনো `array`-তে প্রয়োগ করা যায় (`key` যেকোনো অনন্য স্ট্রিং, যা টাইপ স্তরে অ্যারেগুলোকে আলাদা করতে লাগে)। এটি এই অ্যারের উপাদান পড়তে দেবে কেবল সেই ইনডেক্স দিয়ে, যা বিশেষ জেনেরিক টাইপ `Index<typeof array>` দিয়ে এই অ্যারে থেকেই পাওয়া (এর জন্য `tsconfig.json`-এ [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) অপশন চালু থাকতে হবে):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

এমন ইনডেক্স দিয়ে পড়লে অ্যারেতে উপাদানটি আছে বলে নিশ্চয়তা থাকতে হবে। অন্য যেকোনো ইনডেক্স দিয়ে পড়লে এমন নিশ্চয়তা নেই (উপাদান না-ও থাকতে পারে):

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

`assertArrayIndex` ফাংশন টাপলের ওপর কল করা যায় না (কারণ সেখানে উপাদান পড়ার টাইপ আগে থেকেই ভালোভাবে ঠিক করা):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(প্রস্তাবিত API-এর নকশা নিয়ে আরও কথা: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329)।)
