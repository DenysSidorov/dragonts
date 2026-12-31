---
id: 296
title: Permutation
lang: hi
level: medium
tags: union
origin: ghaiklor
---

## चुनौती

क्रमचय (permutation) का टाइप बनाएँ, जो यूनियन टाइप को ऐसे ऐरे में बदले जिसमें यूनियन के सभी क्रमचय हों।

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## हल

मेरी पसंदीदा चुनौतियों में से एक। पहली नज़र में यह बहुत जटिल लगती है, लेकिन है नहीं।

हल समझने के लिए मैं आपको [“फूट डालो और राज करो” (divide and conquer) एल्गोरिदम](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm) के बारे में बताता हूँ। अगर पूरे काम का हल न मिले, तो उसके एक हिस्से का हल खोजें। सभी एलिमेंट के क्रमचय खोजने की जगह 0 या 1 एलिमेंट से शुरू करते हैं।

अगर `T` को `never` मिले, तो बस खाली ऐरे लौटाते हैं। मतलब कोई एलिमेंट नहीं, इसलिए क्रमचय भी नहीं, यानी खाली ऐरे। नहीं तो `T` में एक एलिमेंट है, और जैसा हम जानते हैं, एक एलिमेंट का क्रमचय वही एलिमेंट है। इसे कंडीशनल टाइप में लिखते हैं:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

ऊपर के हल से एक टेस्ट तो अभी पास हो जाता है, जो एक एलिमेंट वाले यूनियन का सही क्रमचय जाँचता है। ठीक योजना के अनुसार।

लेकिन दो एलिमेंट के क्रमचय कैसे खोजें? वही “divide and conquer”। जैसे, हमें `Permutation<‘A’ | ‘B’>` खोजना है, तो क्या करें? पहला एलिमेंट `A` लेकर यूनियन के बाकी हिस्से का क्रमचय खोजना है, यहाँ `Permutation<‘B’>`। दूसरे एलिमेंट `B` के साथ भी यही। एलिमेंट `B` लेते हैं और `Permutation<‘A’>` खोजते हैं। और यह तो हमें पहले से आता है!

इसे चित्र जैसा दिखाने की कोशिश करता हूँ:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

यानी रिकर्शन में चाहे जितना गहरे जाएँ, कभी न कभी उसकी आधार स्थिति पर रुकेंगे। आधार स्थिति वह है जहाँ एक एलिमेंट का क्रमचय खोजना हो, और उसका जवाब हमें पता है।

अब इसे टाइप सिस्टम में कैसे लिखें? TypeScript में कंडीशनल टाइप यूनियन पर वितरणशील होते हैं। जब हम `T extends Some<T>` लिखते हैं और `T` यूनियन है, तो TypeScript असल में यूनियन `T` का हर एलिमेंट लेकर उस पर शर्त लगाता है। `T extends infer U ? U : never` लिखकर हम यूनियन पर चल सकते हैं और उससे एलिमेंट ले सकते हैं। इस तरह रिकर्सिव कॉल से एलिमेंट हटाए जा सकते हैं।

यूनियन के एलिमेंट और रिकर्शन से क्या हटाना है, यह जानने के बाद हम अपना “divide and conquer” बना सकते हैं। `[T]` वाले मामले को अपने एल्गोरिदम से बदलते हैं:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

हल के क़रीब हैं। सिद्धांत में तो इसे काम करना चाहिए, पर नहीं करता। क्या गड़बड़ हुई? क्रमचय की जगह `never` मिलता है। थोड़ी छानबीन के बाद पता चला कि `T` को ऐरे में लपेटना है:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

अब सबसे उलटी लगने वाली बात बची है, और सच कहूँ तो मुझे अब भी समझ नहीं आया कि वहाँ क्या होता है। हमारे मामले में `T extends infer U` वैसे काम नहीं करता जैसा मैंने सोचा था। मैं दंग रह गया जब केवल टाइप पैरामीटर `T` को दूसरे में कॉपी करने से समस्या हल हो गई:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
