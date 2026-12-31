---
id: 25170
title: Replace First
lang: hi
level: medium
tags: infer array
origin: ghaiklor
---

## चुनौती

टाइप ReplaceFirst<T, S, R> बनाएँ, जो टपल T में S की पहली मौजूदगी को R से बदले। अगर T में ऐसा S न हो, तो परिणाम T होना चाहिए।

## हल

दिलचस्प चुनौती है। इसे एक-एक क़दम समझाता हूँ।

पहले `T` को बाँटकर सूची का पहला आइटम और बाकी infer करते हैं, फिर जाँचते हैं कि वह उसे `extends` करता है जिसे बदलना है, यानी `S` को। अगर खोजा जा रहा एलिमेंट सूची की शुरुआत में मिल जाए, तो उसे `First` कहेंगे और `[First, ...Rest]` लौटाएँगे।

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

यह हल पहला मिलान बदल देता है, लेकिन अगर एलिमेंट बीच में या अंत में हो तो? तब हर एलिमेंट पर रिकर्सिव रूप से चलना होगा। जब एलिमेंट शुरुआत में न मिले, तो दूसरी शाखा में जाकर रिकर्सिव कॉल करेंगे और `ReplaceFirst` को `Rest, S, R` देंगे, ताकि मेल मिलने तक हर एलिमेंट जाँचा जाए।

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
