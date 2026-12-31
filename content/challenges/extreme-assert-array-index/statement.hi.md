कभी-कभी हम ऐरे पर चलने के लिए इंडेक्स वाला पुराना भरोसेमंद `for` लूप इस्तेमाल करना चाहते हैं। लेकिन तब TypeScript यह बिल्कुल नहीं जाँचता कि हम ऐरे के एलिमेंट को उसके असली इंडेक्स से (जो ऐरे की लंबाई से बाहर न हो) पढ़ रहे हैं, या कि हम इंडेक्स की जगह कोई मनमानी संख्या या किसी दूसरे ऐरे का इंडेक्स तो नहीं दे रहे (मैट्रिक्स या ग्राफ़ पर चलने वाले नेस्टेड लूप में):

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

आप (`tsconfig.json` में) [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) विकल्प चालू कर सकते हैं, लेकिन तब हर बार ऐरे का एलिमेंट पढ़ते समय जाँचना पड़ेगा कि वह मौजूद है। यह लंबा और असुविधाजनक है, ख़ासकर इसलिए कि ऐसे `for` लूप में हमें भरोसा होता है कि इंडेक्स ऐरे की लंबाई से बाहर नहीं जाता:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

एक असर्शन फ़ंक्शन `assertArrayIndex(array, key)` लिखें, जिसे किसी भी `array` पर लगाया जा सके (`key` कोई भी अनोखी स्ट्रिंग है, जो टाइप स्तर पर ऐरे को अलग पहचानने के लिए चाहिए)। यह इस ऐरे के एलिमेंट तक पहुँच केवल उसी इंडेक्स से दे जो विशेष जेनेरिक टाइप `Index<typeof array>` से इसी ऐरे से मिला हो (इसके लिए `tsconfig.json` में [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) विकल्प चालू होना चाहिए):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

ऐसे इंडेक्स से पढ़ने पर यह गारंटी होनी चाहिए कि ऐरे में एलिमेंट मौजूद है। किसी और इंडेक्स से पढ़ने पर ऐसी गारंटी नहीं होती (हो सकता है एलिमेंट न हो):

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

`assertArrayIndex` फ़ंक्शन को टपल पर नहीं बुलाया जा सकता (क्योंकि उनमें एलिमेंट तक पहुँच पहले से ही अच्छी तरह टाइप की हुई है):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(प्रस्तावित API के डिज़ाइन पर अतिरिक्त विचार: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329)।)
