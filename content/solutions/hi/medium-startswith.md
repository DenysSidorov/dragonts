---
id: 2688
title: StartsWith
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`StartsWith<T, U>` बनाएँ, जो दो सटीक स्ट्रिंग टाइप ले और बताए कि `T`, `U` से शुरू होता है या नहीं

उदाहरण के लिए

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## हल

TypeScript के टेम्पलेट लिटरल टाइप जानने पर हल बिल्कुल साफ़ हो जाता है। `any` टाइप वाले शुरुआती टाइप से शुरू करते हैं:

```typescript
type StartsWith<T, U> = any;
```

जाँचना है कि इनपुट टाइप पैरामीटर `T`, `U` के स्ट्रिंग लिटरल से शुरू होता है या नहीं। मैं इसे और सरल करके पहले कंडीशनल टाइप से बस यह जाँचूँगा कि `T`, `U` है या नहीं:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

अगर इनपुट टाइप पैरामीटर `T`, टाइप पैरामीटर `U` जैसा ही है, तो कंडीशनल टाइप की सत्य वाली शाखा में जाएँगे। लेकिन उनका बराबर होना ज़रूरी नहीं। जाँचना है कि वह `U` से शुरू होता है या नहीं। यानी लिटरल टाइप में `U` के बाद कुछ हो, तो हमें फ़र्क नहीं पड़ता। इसलिए वहाँ `any` टाइप रखते हैं:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

अगर टाइप `T`, `U` से शुरू होने वाली स्ट्रिंग के पैटर्न से मेल खाता है, तो `true` लिटरल टाइप लौटाते हैं। नहीं तो `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

सभी टेस्ट पास हो गए, लेकिन कंपाइल त्रुटि अब भी है: “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“। वजह यह है कि हमने जेनेरिक पर सीमा लगाकर नहीं बताया कि `U` स्ट्रिंग है। उसे जोड़ते हैं:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
