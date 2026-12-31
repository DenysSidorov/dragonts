---
id: 1042
title: IsNever
lang: hi
level: medium
tags: union utils
origin: ghaiklor
---

## चुनौती

टाइप IsNever बनाएँ, जो इनपुट टाइप `T` ले। अगर टाइप `never` में हल होता है, तो `true` लौटाएँ, नहीं तो `false`।

उदाहरण के लिए:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## हल

सबसे ज़ाहिर हल है कंडीशनल टाइप से जाँचना कि टाइप को `never` में असाइन किया जा सकता है या नहीं। अगर टाइप `T` को `never` में असाइन कर सकें, तो `true` लौटाते हैं, नहीं तो `false`।

```typescript
type IsNever<T> = T extends never ? true : false;
```

अफ़सोस, ख़ुद `never` वाला टेस्ट पास नहीं होता। ऐसा क्यों?

जब बाईं ओर जेनेरिक हो और उसके ज़रिए यूनियन दिया जाए, तो `extends` वितरणशील हो जाता है। `never` खाली यूनियन है, इसलिए जब `never` को _जेनेरिक के ज़रिए_ दिया जाता है, तो `extends` के दाईं ओर कुछ नहीं बँटता, और सब कुछ `never`, यानी खाली यूनियन, में हल हो जाता है।

इस वितरण से बचने के लिए `extends` के दोनों ओर को वर्गाकार कोष्ठक में रख सकते हैं। इस तरह `extends` के बाईं ओर ख़ुद जेनेरिक नहीं, बल्कि जेनेरिक वाला टपल होता है।

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

इसे जुगाड़ कहें, हैक कहें या असली हल, इससे टेस्ट पास हो जाता है और हमें ऐसा जेनेरिक टाइप मिलता है जो जाँचता है कि टाइप `never` है या नहीं।

## संदर्भ

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
