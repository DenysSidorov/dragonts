---
id: 8987
title: Subsequence
lang: hi
level: medium
tags: union
origin: ghaiklor
---

## चुनौती

अनोखे एलिमेंट वाला ऐरे दिया गया है। उसके सभी संभव उप-अनुक्रम लौटाएँ।

उप-अनुक्रम वह अनुक्रम है जो ऐरे से कुछ एलिमेंट हटाकर (या कोई भी न हटाकर) और बचे हुए एलिमेंट का क्रम बदले बिना मिलता है।

उदाहरण के लिए:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## हल

यह वाक़ई कठिन थी। इसे हल करते समय मुझे इससे काफ़ी मिलती-जुलती एक और चुनौती याद आई: [Permutation](./medium-permutation.md)। वहाँ हमने टपल के टुकड़े बनाने के लिए वैरिएडिक टपल टाइप के साथ रिकर्शन इस्तेमाल किया था। लेकिन इसी चुनौती पर रहते हैं और इसे एक-एक क़दम हल करते हैं।

हमेशा की तरह, जिस टाइप को बनाना है उसके खाली रूप से शुरू करूँगा:

```typescript
type Subsequence<T extends any[]> = any;
```

चुनौती काफ़ी बड़ी लगती है, इसलिए मेरा सुझाव है कि पहले इसे छोटे कामों में बाँटें। “divide and conquer” के रास्ते चलने से टाइप बनाना आसान होगा।

मान लीजिए, हमारे पास एक एलिमेंट वाला टपल है। उसका मान infer करने के लिए कंडीशनल टाइप इस्तेमाल कर सकते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

जब टाइप पैरामीटर `T` में एक एलिमेंट वाला टपल होगा, तो वह टाइप पैरामीटर `I` में infer होगा। इस तरह टपल से एलिमेंट मिल जाता है और उसे लौटा सकते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

लेकिन जब टपल में कोई एलिमेंट न हो, तो खाली टपल लौटा सकते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

इस टाइप से हम बिना एलिमेंट वाले या एक एलिमेंट वाले टपल सँभाल सकते हैं। लेकिन इनपुट टपल में एक और एलिमेंट जोड़ते ही बात कठिन हो जाती है। हमारा कंडीशनल टाइप एक से अधिक एलिमेंट नहीं सँभालेगा, इसलिए टपल के बाकी हिस्से को टाइप पैरामीटर `R` में infer करते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

इस समय हमने इनपुट टपल को टाइप पैरामीटर `I` में एक एलिमेंट और टाइप पैरामीटर `R` में बाकी टपल में बाँट दिया है।

चुनौती के अनुसार उप-अनुक्रम टपल के रूप में लौटाने हैं। इसलिए लौटाए जाने वाले टाइप `I` को टपल में लपेटते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

रिकर्शन के बिना केवल एक उप-अनुक्रम है, लेकिन बाकी टपल के उप-अनुक्रम भी शामिल करने हैं। इसके लिए उसी टाइप को बाकी टपल पर, `I` वाले एलिमेंट के बिना, रिकर्सिव रूप से बुलाते हैं:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

अब दूसरे अनुक्रम यूनियन टाइप में जोड़ने हैं, ताकि सभी संभावनाएँ मिल जाएँ:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

हमारे पास जो है उसे मामलों के अनुसार समेटते हैं:

- जब `T` खाली टपल है, तो कंडीशनल टाइप लागू नहीं होगा और खाली टपल लौटेगा।
- जब `T` एक एलिमेंट वाला टपल है, तो कंडीशनल टाइप मेल खाएगा। वह एलिमेंट टाइप पैरामीटर `I` में infer होगा, जबकि `R` खाली टपल होगा। खाली टपल के साथ टाइप को रिकर्सिव रूप से बुलाने पर खाली टपल लौटेगा, जैसा पिछले बिंदु में बताया गया।
- जब `T` में एक से अधिक एलिमेंट हों, तो यह टपल को छोटे टपल में बाँटता है और ऊपर के दो बुनियादी मामले आने तक उन्हें रिकर्सिव रूप से भेजता है। परिणाम यूनियन टाइप में इकट्ठे होते जाते हैं।

इस तरह हमने टपल के उप-अनुक्रम पाने वाला टाइप बना लिया।

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
