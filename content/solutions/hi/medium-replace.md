---
id: 116
title: Replace
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`Replace<S, From, To>` बनाएँ, जो दी गई स्ट्रिंग `S` में स्ट्रिंग `From` को एक बार `To` से बदले

उदाहरण के लिए

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## हल

हमारे पास इनपुट स्ट्रिंग `S` है, जिसमें `From` का मिलान खोजकर उसे `To` से बदलना है। मतलब स्ट्रिंग को तीन हिस्सों में बाँटकर हर एक को infer करना है।

इसी से शुरू करते हैं। `From` मिलने तक स्ट्रिंग का बायाँ हिस्सा, ख़ुद `From`, और उसके बाद का सब कुछ दाएँ हिस्से के रूप में infer करते हैं:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

इन्फ़रेंस सफल हो, तो `From` मिल गया और आसपास की स्ट्रिंग के हिस्से भी हमारे पास हैं। इसलिए उन हिस्सों को जोड़कर और मिलान को बदलकर नया टेम्पलेट लिटरल टाइप लौटा सकते हैं:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

हल बिना दिक़्क़त काम करता है, सिवाय तब जब `From` खाली स्ट्रिंग हो। तब TypeScript हिस्से infer नहीं करेगा। खाली स्ट्रिंग के लिए सीमांत मामला जोड़कर इसे ठीक करते हैं:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
