---
id: 114
title: CamelCase
lang: hi
level: hard
tags: template-literal
origin: ghaiklor
---

## चुनौती

`CamelCase<T>` बनाएँ, जो `snake_case` स्ट्रिंग को `camelCase` में बदले।

उदाहरण के लिए

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## हल

स्ट्रिंग के हिस्से infer करने के लिए एक आम पैटर्न है: हाइफ़न। हाइफ़न से पहले का सब कुछ सिर (head) है और उसके बाद का सब कुछ पूँछ (tail)। इन हिस्सों को infer करते हैं।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

अगर ऐसा पैटर्न न हो तो? हम इनपुट स्ट्रिंग बिना बदले लौटा देते हैं।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

लेकिन अगर पैटर्न है, तो हाइफ़न हटाकर पूँछ का पहला अक्षर बड़ा करना है। यह भी न भूलें कि और उप-स्ट्रिंग भी हो सकती हैं, इसलिए यह काम रिकर्सिव रूप से करते हैं।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

अब समस्या यह है कि हम उन मामलों को नहीं सँभालते जहाँ पूँछ पहले से बड़े अक्षर से शुरू होती है। इसे यह जाँचकर ठीक कर सकते हैं कि क्या पूँछ को बड़े अक्षर वाली पूँछ में असाइन किया जा सकता है।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

अगर पूँछ पहले से बड़े अक्षर से शुरू हो, तो क्या करेंगे? हाइफ़न बनाए रखना है और बस इसे छोड़ देना है। ज़ाहिर है, यह भी रिकर्सिव रूप से करना है।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

हमें ऐसा टाइप मिल गया जो टेम्पलेट लिटरल टाइप को "camelCase" बना सकता है, बढ़िया!

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
