---
id: 62
title: Type Lookup
lang: hi
level: medium
tags: union map
origin: ghaiklor
---

## चुनौती

कभी-कभी आप यूनियन में किसी टाइप को उसके गुणों से खोजना चाह सकते हैं।

इस चुनौती में हम यूनियन `Cat | Dog` में साझा फ़ील्ड `type` से खोजकर उससे मेल खाता टाइप पाना चाहते हैं। यानी नीचे दिए उदाहरण में हमें `LookUp<Dog | Cat, 'dog'>` से `Dog` और `LookUp<Dog | Cat, 'cat'>` से `Cat` मिलना चाहिए।

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## हल

पहले मुझे लगा कि यह ढेर सारी व्याख्याओं वाला बहुत बड़ा हल होगा, लेकिन इसमें कुछ भी असाधारण नहीं निकला।

हम TypeScript के [कंडीशनल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) जानते हैं, और यह भी कि उनसे जाँचा जा सकता है कि टाइप किसी ख़ास ढाँचे (अगर ऐसा कह सकूँ) में असाइन हो सकता है या नहीं।

तो जाँचते हैं कि `U` को `{ type: T }` में असाइन किया जा सकता है या नहीं:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

वैसे, ध्यान देने लायक बात है कि TypeScript में कंडीशनल टाइप [वितरणशील](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types) होते हैं। इसलिए यूनियन का हर आइटम हमारी शर्त पर जाँचा जाएगा।

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
