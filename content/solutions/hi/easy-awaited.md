---
id: 189
title: Awaited
lang: hi
level: easy
tags: promise
origin: ghaiklor
---

## चुनौती

अगर हमारे पास Promise जैसा कोई लिपटा हुआ (wrapped) टाइप है, तो उसके अंदर का टाइप कैसे पाएँ?

उदाहरण के लिए: अगर हमारे पास `Promise<ExampleType>` है, तो ExampleType कैसे पाएँ?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> यह प्रश्न [@maciejsikora](https://github.com/maciejsikora) के [मूल लेख](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) से लिया गया है

## हल

काफ़ी दिलचस्प चुनौती है, जिसके लिए TypeScript की एक ऐसी सुविधा जाननी ज़रूरी है जिसे, मेरी राय में, कम आँका जाता है।

लेकिन मेरा मतलब क्या है, यह बताने से पहले चुनौती को समझते हैं। लेखक हमसे टाइप को अनरैप करने को कहते हैं। अनरैप क्या है? किसी टाइप के अंदर का टाइप निकालना।

एक उदाहरण से समझाता हूँ। अगर आपके पास `Promise<string>` टाइप है, तो `Promise` को अनरैप करने पर `string` टाइप मिलेगा। हमने बाहरी टाइप से अंदर का टाइप निकाल लिया।

ध्यान दें कि टाइप को रिकर्सिव रूप से अनरैप करना भी ज़रूरी है। जैसे, अगर टाइप `Promise<Promise<string>>` है, तो `string` टाइप लौटाना है।

अब चुनौती पर आते हैं। मैं सबसे सरल मामले से शुरू करूँगा। अगर हमारे `Awaited` टाइप को `Promise<string>` मिले, तो `string` लौटाना है, नहीं तो `T` ही लौटाना है, क्योंकि वह प्रॉमिस नहीं है:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

लेकिन एक समस्या है। इस तरह हम `Promise` में केवल स्ट्रिंग सँभाल पाते हैं, जबकि हमें हर मामला सँभालना है। तो यह कैसे करें? अगर हमें पता ही नहीं कि `Promise` में क्या है, तो उसका टाइप कैसे निकालें?

इसके लिए TypeScript में कंडीशनल टाइप के अंदर टाइप इन्फ़रेंस है! आप कंपाइलर से कह सकते हैं, “सुनो, जब तुम्हें पता चल जाए कि टाइप क्या है, तो उसे मेरे टाइप पैरामीटर में रख देना।” आप [कंडीशनल टाइप में टाइप इन्फ़रेंस के बारे में यहाँ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types) और पढ़ सकते हैं।

टाइप इन्फ़रेंस जानने के बाद हम अपना हल सुधार सकते हैं। कंडीशनल टाइप में `Promise<string>` जाँचने की जगह हम `string` को `infer R` से बदल देते हैं, क्योंकि हमें नहीं पता कि वहाँ क्या होगा। हमें बस इतना पता है कि यह `Promise<T>` है, जिसके अंदर कोई टाइप है।

जैसे ही TypeScript को `Promise` के अंदर का टाइप पता चलता है, वह उसे हमारे टाइप पैरामीटर `R` में रख देता है, और वह “true” शाखा में उपलब्ध हो जाता है। ठीक वहीं हम उसे लौटाते हैं:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

काम लगभग पूरा है, लेकिन `Promise<Promise<string>>` टाइप से हमें अब भी `Promise<string>` मिलता है। इसलिए यही प्रक्रिया रिकर्सिव रूप से दोहरानी है, जो ख़ुद `Awaited` टाइप का इस्तेमाल करके होता है:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
