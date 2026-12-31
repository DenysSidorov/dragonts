---
id: 106
title: Trim Left
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`TrimLeft<T>` बनाएँ, जो सटीक स्ट्रिंग टाइप ले और शुरुआत के ख़ाली स्पेस हटाकर नई स्ट्रिंग लौटाए।

उदाहरण के लिए

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## हल

टाइप में टेम्पलेट स्ट्रिंग के साथ काम करना हो, तो [टेम्पलेट लिटरल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) इस्तेमाल करने होते हैं। इनसे टाइप सिस्टम में स्ट्रिंग दिखाई जा सकती हैं।

यहाँ दो मामले हैं: बाईं ओर स्पेस वाली स्ट्रिंग और बिना स्पेस वाली स्ट्रिंग। अगर स्पेस है, तो स्ट्रिंग का दूसरा हिस्सा infer करके उसमें फिर से स्पेस जाँचना है। नहीं तो infer किया गया हिस्सा बिना बदले लौटाते हैं।

एक कंडीशनल टाइप लिखते हैं, ताकि टाइप इन्फ़रेंस इस्तेमाल कर सकें, और उसे टेम्पलेट लिटरल टाइप से मिलाते हैं:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

पता चला कि यह हल नहीं है। कुछ टेस्ट पास नहीं होते। वजह यह है कि हम नई पंक्ति और टैब नहीं सँभालते। स्पेस की जगह तीनों का यूनियन रखकर इसे ठीक करते हैं:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
