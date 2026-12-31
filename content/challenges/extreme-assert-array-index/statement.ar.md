نحتاج أحيانًا إلى حلقة `for` التقليدية مع فهرس للمرور على مصفوفة، لكن TypeScript لا يتحقق في هذه الحالة إطلاقًا من أننا نصل إلى عنصر المصفوفة بفهرسه الحقيقي (لا يتجاوز طول المصفوفة)، ولا من أننا لا نستخدم رقمًا عشوائيًا كفهرس أو فهرس مصفوفة أخرى (في الحلقات المتداخلة، للمرور على المصفوفات الرياضية أو البيانات الشجرية):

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

يمكنك تفعيل الخيار [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (في `tsconfig.json`)، لكن عندها سيلزمك في كل مرة تصل فيها إلى عنصر أن تتحقق من وجوده، وهذا مطوّل بعض الشيء وغير مريح، خصوصًا أننا واثقون في حلقة `for` كهذه من أن الفهرس لا يتجاوز طول المصفوفة:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

اكتب دالة تأكيد `assertArrayIndex(array, key)` يمكن تطبيقها على أي `array` (مع سلسلة نصية فريدة `key` لازمة للتمييز بين المصفوفات على مستوى الأنواع)، بحيث لا تسمح بالوصول إلى عناصر هذه المصفوفة إلا بالفهرس المأخوذ منها عبر النوع العام الخاص `Index<typeof array>` (تتطلب هذه الوظيفة تفعيل الخيار [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) في `tsconfig.json`):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

عند الوصول بهذا الفهرس يجب ضمان وجود العنصر في المصفوفة، أما عند الوصول بأي فهرس آخر فلا يوجد هذا الضمان (قد لا يكون العنصر موجودًا):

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

لا يمكن استدعاء الدالة `assertArrayIndex` على tuple (لأن الوصول إلى العناصر فيه محدد الأنواع جيدًا أصلًا):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(نقاش إضافي حول تصميم الواجهة المقترحة: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
