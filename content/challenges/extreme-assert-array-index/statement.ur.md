کبھی کبھی ہم ایرے پر چلنے کے لیے انڈیکس والا پرانا `for` لوپ استعمال کرنا چاہتے ہیں، لیکن اس صورت میں TypeScript بالکل نہیں جانچتا کہ ہم ایرے کے عنصر تک اس کے اصل انڈیکس سے پہنچ رہے ہیں (جو ایرے کی لمبائی سے آگے نہ ہو)، یا یہ کہ ہم انڈیکس کے طور پر کوئی بھی نمبر یا کسی دوسرے ایرے کا انڈیکس تو استعمال نہیں کر رہے (میٹرکس یا گراف پر چلنے والے نیسٹڈ لوپ میں):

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

آپ (`tsconfig.json` میں) [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) کا آپشن کھول سکتے ہیں، لیکن پھر ہر بار ایرے کا عنصر پڑھتے وقت جانچنا پڑے گا کہ وہ موجود ہے۔ یہ کچھ لمبا اور بے آرام ہے، خاص طور پر جب ایسے `for` لوپ میں ہمیں یقین ہو کہ انڈیکس ایرے کی لمبائی سے آگے نہیں جاتا:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

ایک اسرشن فنکشن `assertArrayIndex(array, key)` لکھیں جو کسی بھی `array` پر لگ سکے (`key` کوئی بھی منفرد سٹرنگ ہے، جو ٹائپ کی سطح پر ایروں میں فرق کرنے کے لیے چاہیے) اور اس ایرے کے عناصر تک صرف اس انڈیکس سے پہنچنے دے جو خاص جینرک ٹائپ `Index<typeof array>` کے ذریعے اسی ایرے سے ملا ہو (اس کے لیے `tsconfig.json` میں [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) کا آپشن کھلا ہونا ضروری ہے):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

ایسے انڈیکس سے پہنچنے پر ضمانت ہونی چاہیے کہ عنصر ایرے میں موجود ہے، جبکہ کسی دوسرے انڈیکس سے پہنچنے پر ایسی کوئی ضمانت نہیں (ہو سکتا ہے عنصر موجود نہ ہو):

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

`assertArrayIndex` فنکشن کو ٹپل پر کال نہیں کیا جا سکتا (کیونکہ اس میں عناصر تک رسائی کے ٹائپ پہلے ہی اچھی طرح طے ہیں):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(تجویز کردہ API کے ڈیزائن پر مزید بات: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329)۔)
