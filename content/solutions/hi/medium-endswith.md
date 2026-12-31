---
id: 2693
title: EndsWith
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`EndsWith<T, U>` बनाएँ, जो दो सटीक स्ट्रिंग टाइप ले और बताए कि `T`, `U` पर ख़त्म होता है या नहीं

उदाहरण के लिए:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## हल

यह चुनौती medium श्रेणी में है, पर मुझे नहीं लगता कि इसे यहाँ होना चाहिए। यह medium से ज़्यादा आसान स्तर की है। लेकिन फ़ैसला करने वाला मैं कौन होता हूँ।

हमें जाँचना है कि स्ट्रिंग बताई गई स्ट्रिंग पर ख़त्म होती है या नहीं। साफ़ है कि टेम्पलेट लिटरल टाइप काम आएँगे।

ऐसे टेम्पलेट लिटरल टाइप से शुरू करते हैं जो किसी भी स्ट्रिंग को दिखाता है। अभी हमें उसकी सामग्री से मतलब नहीं, इसलिए यहाँ `any` टाइप छोड़ सकते हैं:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

इससे हम कह रहे हैं, “सुनो कंपाइलर, जाँचो कि `T` का स्ट्रिंग लिटरल टाइप, `any` टाइप को extend करता है या नहीं।” और यह सच है, वह करता है।

अब वह उप-स्ट्रिंग जोड़ते हैं जिसे जाँचना है। उप-स्ट्रिंग टाइप पैरामीटर `U` से आती है, और हमें देखना है कि वह स्ट्रिंग के अंत में है या नहीं। तो ऐसा ही करते हैं:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

इस बनावट से हम जाँचते हैं कि स्ट्रिंग किसी भी चीज़ से शुरू हो, पर `U` पर ख़त्म हो। सरल है। अब बस परिणाम के अनुसार बूलियन लिटरल टाइप लौटाने हैं:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
