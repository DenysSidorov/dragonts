---
id: 531
title: String to Union
lang: hi
level: medium
tags: union string
origin: ghaiklor
---

## चुनौती

String to Union टाइप बनाएँ। टाइप स्ट्रिंग आर्ग्युमेंट लेता है। परिणाम इनपुट के अक्षरों का यूनियन होना चाहिए

उदाहरण के लिए

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## हल

इस चुनौती में हर अक्षर पर चलकर उसे यूनियन में जोड़ना है। अक्षरों पर चलना आसान है, वहीं से शुरू करते हैं। बस स्ट्रिंग के दो हिस्से infer करने हैं: पहला अक्षर और पूँछ:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

यहाँ हमें दो टाइप पैरामीटर `C` और `T` (क्रमशः अक्षर और पूँछ) मिलेंगे। अक्षरों पर चलते रहने के लिए टाइप को रिकर्सिव रूप से बुलाकर उसे पूँछ देनी है:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

अब केवल यूनियन बाकी है। पहले अक्षर को यूनियन में जोड़ना है। चूँकि आधार स्थिति में `StringToUnion` से `C | never` मिलता है, बस `C` के साथ यूनियन जोड़ सकते हैं:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
