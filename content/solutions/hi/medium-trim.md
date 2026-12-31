---
id: 108
title: Trim
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`Trim<T>` बनाएँ, जो सटीक स्ट्रिंग टाइप ले और दोनों सिरों के ख़ाली स्पेस हटाकर नई स्ट्रिंग लौटाए।

उदाहरण के लिए

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## हल

[`TrimLeft<T>`](./medium-trimleft.md) जैसा ही काम है (लगभग)। वहाँ हमने टाइप सिस्टम में स्ट्रिंग दिखाने के लिए [टेम्पलेट लिटरल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) इस्तेमाल किए थे।

अब तीन मामले हैं: स्ट्रिंग के बाईं ओर स्पेस, दाईं ओर स्पेस, और दोनों ओर बिना स्पेस वाली स्ट्रिंग।

बाईं ओर स्पेस वाले मामले से शुरू करते हैं। टेम्पलेट लिटरल टाइप को कंडीशनल टाइप से मिलाकर स्पेस के बिना बाकी स्ट्रिंग infer कर सकते हैं। ऐसे में बाईं ओर के स्पेस रिकर्सिव रूप से हटाते रहते हैं, जब तक वे ख़त्म न हो जाएँ, और फिर स्ट्रिंग बिना बदले लौटाते हैं:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

बाईं ओर स्पेस न बचने पर जाँचना है कि दाईं ओर हैं या नहीं, और वहाँ भी यही करना है:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

इस तरह पहले बाईं ओर के, फिर दाईं ओर के स्पेस अलग करते हैं। जब कोई स्पेस न बचे, तो ख़ुद स्ट्रिंग लौटा देते हैं।

लेकिन अब कुछ टेस्ट विफल हैं। वजह यह है कि हम नई पंक्ति और टैब नहीं सँभालते।

मैं यूनियन टाइप दोहराना नहीं चाहता, इसलिए मैंने अलग टाइप बनाया और स्पेस की जगह उसका यूनियन टाइप रखा:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## संदर्भ

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
