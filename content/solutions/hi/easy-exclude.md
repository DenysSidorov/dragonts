---
id: 43
title: Exclude
lang: hi
level: easy
tags: built-in
origin: ghaiklor
---

## चुनौती

बिल्ट-इन `Exclude<T, U>` बनाएँ

> `T` से वे टाइप हटाएँ जिन्हें `U` में असाइन किया जा सकता है

उदाहरण के लिए:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## हल

यहाँ ज़रूरी बात यह जानना है कि TypeScript में कंडीशनल टाइप [वितरणशील (distributive)](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types) होते हैं।

यानी जब आप `T extends U` लिखते हैं और `T` एक यूनियन है, तो असल में TypeScript यूनियन `T` पर चलता है और शर्त हर एलिमेंट पर लगाता है।

इसलिए हल काफ़ी सीधा है। हम जाँचते हैं कि `T` को `U` में असाइन किया जा सकता है या नहीं, और अगर हाँ, तो उसे छोड़ देते हैं:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## संदर्भ

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
