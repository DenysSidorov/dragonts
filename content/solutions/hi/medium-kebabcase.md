---
id: 612
title: KebabCase
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`camelCase` या `PascalCase` स्ट्रिंग को `kebab-case` में बदलें।

`FooBarBaz` -> `foo-bar-baz`

उदाहरण के लिए

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## हल

इसमें ["CamelCase"](./hard-camelcase.md) चुनौती से बहुत कुछ मिलता-जुलता है। इन्फ़रेंस से शुरू करते हैं; हमें पहला अक्षर और पूँछ जाननी है।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

जब अक्षर और पूँछ का पैटर्न न मिले, तो स्ट्रिंग ख़त्म हो चुकी है और कुछ नहीं बचा। इसलिए इनपुट स्ट्रिंग बिना बदले लौटा देते हैं।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

लेकिन पैटर्न मिले, तो दो मामले सँभालने हैं। पहला, जब पूँछ बड़े अक्षर से शुरू नहीं होती, और दूसरा, जब होती है। इसे जाँचने के लिए `Uncapitalize` टाइप इस्तेमाल कर सकते हैं।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

अगर पूँछ बड़े अक्षर से शुरू नहीं होती, तो क्या करें? मतलब हमारे पास “Foo” या “foo” जैसा कुछ हो सकता है। इसलिए पहले अक्षर को छोटा करते हैं और पूँछ को वैसे ही छोड़ देते हैं। बाकी अक्षरों के लिए टाइप लगाते रहना न भूलें।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

आख़िरी मामला वह है जब पूँछ बड़े अक्षर से शुरू होती है, जैसे “fooBar”। पहले अक्षर को छोटा करना है, हाइफ़न जोड़ना है और पूँछ पर रिकर्सिव रूप से काम जारी रखना है। यहाँ पूँछ को छोटा करने की ज़रूरत नहीं, क्योंकि वह `Uncapitalize<C>` पर वैसे भी छोटी हो जाएगी।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
