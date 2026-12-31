---
id: 599
title: Merge
lang: hi
level: medium
tags: object
origin: ghaiklor
---

## चुनौती

दो टाइप को मिलाकर एक नया टाइप बनाएँ। दूसरे टाइप की कुंजियाँ पहले टाइप की कुंजियों की जगह लेती हैं।

उदाहरण के लिए

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## हल

यह चुनौती मुझे [“append to object”](./medium-append-to-object.md) चुनौती की याद दिलाती है। वहाँ हमने ऑब्जेक्ट और स्ट्रिंग की सभी प्रॉपर्टी जमा करने के लिए यूनियन ऑपरेटर इस्तेमाल किया था।

वही तरकीब यहाँ दोनों ऑब्जेक्ट की प्रॉपर्टी के सभी नाम जमा करने में लगा सकते हैं। तब हमारे मैप्ड टाइप में दोनों ऑब्जेक्ट की प्रॉपर्टी होंगी:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

दोनों ऑब्जेक्ट की प्रॉपर्टी के नाम मिलने पर उनके मानों के टाइप लेना शुरू कर सकते हैं। हम `S` से शुरू करते हैं, क्योंकि उसकी प्राथमिकता अधिक है और वह `F` के मान का टाइप बदल सकता है। लेकिन यह भी जाँचना है कि प्रॉपर्टी `S` में है या नहीं:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

अगर प्रॉपर्टी `S` में नहीं है, तो जाँचते हैं कि वह `F` में है या नहीं, और अगर है, तो मान का टाइप वहाँ से लेते हैं:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

इस तरह हम दो ऑब्जेक्ट मिला देते हैं, जिनमें `S` की प्राथमिकता अधिक है।

## संदर्भ

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
