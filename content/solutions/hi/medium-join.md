---
id: 5310
title: Join
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

Array.join का टाइप संस्करण बनाएँ। Join<T, U> ऐरे T और स्ट्रिंग या संख्या U लेता है और U से जोड़ा गया ऐरे T लौटाता है।

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## हल

पहली नज़र में सबसे आसान हल है टपल के आइटम पर एक-एक करके चलना और उनकी सामग्री व विभाजक वाला टेम्पलेट लिटरल टाइप लौटाना।

जिस टाइप को बनाना है, उसके खाली रूप से शुरू करते हैं:

```typescript
type Join<T, U> = any;
```

टपल पर चलने की क्लासिक तरकीब है पहला एलिमेंट और बाकी infer करना, फिर रिकर्शन। पहले इन्फ़रेंस जोड़ते हैं:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

यहाँ हम टपल की स्ट्रिंग (`S`) और बाकी (`R`) infer करते हैं। infer की गई स्ट्रिंग का क्या करें? उसके बाद टाइप पैरामीटर `U` से विभाजक जोड़ना है:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

इस टाइप से हम टपल के पहले एलिमेंट में विभाजक जोड़ सकते हैं। लेकिन यह टपल के अंत तक करना है, इसलिए बाकी को जोड़ते रहते हैं:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

लेकिन वह मामला छूट गया है जब कोई एलिमेंट नहीं बचा। तब खाली स्ट्रिंग लौटाते हैं, ताकि परिणाम में कुछ गड़बड़ न हो:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

हल काम करता लगता है, लेकिन कंपाइलर की कुछ त्रुटियाँ हैं। पहले उन्हें ठीक करते हैं। पहली त्रुटि है “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”। यही त्रुटि टाइप पैरामीटर `U` पर भी है। जेनेरिक पर सीमाएँ लगाकर इसे ठीक कर सकते हैं:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

ये सीमाएँ जाँचती हैं कि इनपुट टाइप पैरामीटर वही हैं जिनकी उम्मीद है। अब कंपाइलर को बताना है कि जो टाइप हम infer कर रहे हैं वे भी स्ट्रिंग हैं। इसलिए इन्फ़रेंस वाले ब्लॉक में भी यही जोड़ते हैं:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

काफ़ी क़रीब हैं, लेकिन अभी नहीं... यह हल अंत में एक डैश जोड़ देता है, जो हमें नहीं चाहिए। जैसे, apple देने पर मिलेगा:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

उसे वहाँ से कैसे हटाएँ? सीधे विभाजक रखने की जगह जाँचते हैं कि कुछ स्ट्रिंग बची हैं या नहीं:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

इसके लिए टपल `R` की `length` देखते हैं, जिसमें बाकी हिस्सा रखा है। अगर बाकी खाली है, तो आगे कुछ करना नहीं है, इसलिए वहाँ विभाजक की ज़रूरत नहीं:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

बाकी सभी मामलों में विभाजक रखते हैं:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
