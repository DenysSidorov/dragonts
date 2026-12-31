---
id: 529
title: Absolute
lang: hi
level: medium
tags: math template-literal
origin: ghaiklor
---

## चुनौती

टाइप `Absolute` बनाएँ, जो string, number या bigint ले। परिणाम धनात्मक संख्या की स्ट्रिंग होना चाहिए

उदाहरण के लिए

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## हल

संख्या का निरपेक्ष मान पाने का सबसे आसान तरीका है उसे स्ट्रिंग में बदलकर “-” चिह्न हटा देना। मज़ाक नहीं कर रहा, सच में, बस “-” चिह्न हटा दें।

इसके लिए जाँच सकते हैं कि टाइप के टेम्पलेट लिटरल में “-” चिह्न है या नहीं। अगर है, तो “-” के बिना वाला हिस्सा infer करते हैं, नहीं तो टाइप को ही लौटा देते हैं:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

जैसे, अगर हम टाइप `T = “-50”` दें, तो वह `“-<N>”` से मेल खाएगा, जहाँ `N` बस “50” होगा। यह ऐसे काम करता है।

हम देखते हैं कि कुछ टेस्ट अब भी विफल हैं। वजह यह है कि हम हर बार स्ट्रिंग नहीं लौटाते। धनात्मक संख्या देने पर वह लिटरल टाइप से मेल नहीं खाती और संख्या ही लौटती है, जबकि हमें स्ट्रिंग लौटानी है।

अपने `T` को टेम्पलेट लिटरल टाइप में लपेटकर इसे ठीक करते हैं:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

फिर भी कुछ टेस्ट विफल हैं। हम वह मामला नहीं सँभालते जहाँ `T` ऋणात्मक संख्या है। संख्या शर्त के टेम्पलेट लिटरल टाइप से मेल नहीं खाती, इसलिए ऋणात्मक संख्या स्ट्रिंग के रूप में लौट आती है। इससे बचने के लिए संख्या को स्ट्रिंग में बदल सकते हैं:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

नतीजे में हमें ऐसा टाइप मिला जो कोई भी `number`, `string` या `bigint` लेकर उसे स्ट्रिंग में बदलता है। उसके बाद “-” चिह्न के बिना संख्या infer करके लौटाता है, या स्ट्रिंग को बिना बदले लौटा देता है।

## संदर्भ

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
