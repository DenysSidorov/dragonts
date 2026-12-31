---
id: 13
title: Hello, World
lang: ur
level: warm
tags: warm-up
origin: ghaiklor
---

## چیلنج

ہیلو، دنیا!

Type Challenges میں ہم جانچ کے لیے خود ٹائپ سسٹم استعمال کرتے ہیں۔

اس چیلنج میں آپ کو نیچے کا کوڈ یوں بدلنا ہے کہ ٹیسٹ پاس ہو جائیں (ٹائپ کی کوئی خرابی نہ رہے)۔

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

کوڈنگ شروع کرنے کے لیے `Take the Challenge` کا بٹن دبائیں! مزے سے کوڈ کریں!

## حل

یہ وارم اپ چیلنج ہے، جس سے playground، چیلنج کرنے کا طریقہ اور باقی چیزیں جان سکیں۔ یہاں ہمیں واقعی بس اتنا کرنا ہے کہ `any` کی جگہ `string` ٹائپ رکھ دیں:

```ts
type HelloWorld = string;
```

## حوالہ جات

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)
