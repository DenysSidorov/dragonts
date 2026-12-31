---
id: 4803
title: Trim Right
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`TrimRight<T>` बनाएँ, जो सटीक स्ट्रिंग टाइप ले और अंत के ख़ाली स्पेस हटाकर नई स्ट्रिंग लौटाए।

उदाहरण के लिए:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## हल

यह चुनौती असल में [Trim](./medium-trim.md) और [Trim Left](./medium-trimleft.md) जैसी ही है। लेकिन इस बार दाईं ओर के ख़ाली स्पेस हटाने हैं।

हमेशा की तरह, जिस टाइप को बनाना है उसके खाली रूप से शुरू करते हैं:

```typescript
type TrimRight<S extends string> = any;
```

अब कैसे जाँचें कि स्ट्रिंग ख़ाली स्पेस पर ख़त्म होती है? इसके लिए कंडीशनल टाइप में इनपुट स्ट्रिंग लिटरल टाइप लेकर उसके अंत में स्पेस जोड़ सकते हैं:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

वहाँ `infer T` वाले हिस्से पर ध्यान दें। अगर स्ट्रिंग सच में स्पेस पर ख़त्म होती है, तो स्पेस के बिना वाला हिस्सा लेना है। इसलिए स्ट्रिंग का वह हिस्सा टाइप पैरामीटर `T` में infer करते हैं।

दाईं ओर के स्पेस के बिना स्ट्रिंग का हिस्सा मिल गया, तो उसे लौटा सकते हैं:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

लेकिन इससे केवल एक स्पेस की समस्या हल होगी। अगर स्पेस ज़्यादा हों तो? उनके लिए तब तक हटाते रहना है जब तक एक भी न बचे। उसी टाइप को रिकर्सिव रूप से बुलाने से यह आसानी से हो जाता है:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

अब हमारा टाइप एक-एक करके रिकर्सिव रूप से स्पेस हटाएगा, जब तक कोई स्पेस न बचे। तब कंडीशनल टाइप मेल नहीं खाएगा और असत्य वाली शाखा में जाएगा। वहाँ, चूँकि इस चरण पर कोई स्पेस नहीं है, इनपुट स्ट्रिंग बिना बदले लौटा सकते हैं:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

मुझे लगा कि बस, यही हल है। लेकिन कुछ टेस्ट विफल हैं। वजह यह है कि हम टैब और नई पंक्ति के अक्षर नहीं सँभालते। इसलिए उन्हें `Whitespace` नाम के अलग टाइप में रखते हैं, जहाँ सँभाले जाने वाले अक्षरों की सूची बनाते हैं:

```typescript
type Whitespace = " " | "\n" | "\t";
```

अब बस सीधे लिखे अक्षर की जगह यह टाइप रखें:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

दोनों टाइप वाला पूरा हल है:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## संदर्भ

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
