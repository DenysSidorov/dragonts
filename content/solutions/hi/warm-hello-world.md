---
id: 13
title: Hello, World
lang: hi
level: warm
tags: warm-up
origin: ghaiklor
---

## चुनौती

नमस्ते, दुनिया!

Type Challenges में हम जाँच के लिए टाइप सिस्टम का ही इस्तेमाल करते हैं।

इस चुनौती में आपको नीचे दिया कोड ऐसे बदलना है कि टेस्ट पास हो जाएँ (टाइप की कोई त्रुटि न रहे)।

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

कोडिंग शुरू करने के लिए `Take the Challenge` बटन दबाएँ! मज़े से कोड लिखें!

## हल

यह वार्म-अप चुनौती है, जिससे playground, चुनौतियाँ करने का तरीका और बाकी चीज़ें जान सकें। यहाँ हमें सचमुच बस इतना करना है कि `any` की जगह `string` टाइप रख दें:

```ts
type HelloWorld = string;
```

## संदर्भ

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)
