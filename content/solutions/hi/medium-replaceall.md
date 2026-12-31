---
id: 119
title: ReplaceAll
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`ReplaceAll<S, From, To>` बनाएँ, जो दी गई स्ट्रिंग `S` में सभी उप-स्ट्रिंग `From` को `To` से बदले

उदाहरण के लिए

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## हल

हम यह हल [`Replace`](./medium-replace.md) टाइप के हल पर बनाएँगे।

इनपुट स्ट्रिंग `S` को तीन हिस्सों में बाँटना है: `From` से पहले का बायाँ हिस्सा, ख़ुद `From`, और `From` के बाद का दायाँ हिस्सा। यह कंडीशनल टाइप और इन्फ़रेंस से हो सकता है।

स्ट्रिंग infer होने और हिस्से पता चलने पर उन हिस्सों और ज़रूरी `To` से बना नया टेम्पलेट लिटरल टाइप लौटा सकते हैं:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

यह हल एक मिलान बदलेगा, लेकिन हमें सभी मिलान बदलने हैं। नई स्ट्रिंग को ख़ुद उसी टाइप के पैरामीटर में (रिकर्सिव रूप से) देकर यह आसानी से हो जाता है:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

लेकिन अगली रिकर्सिव कॉल में अक्षर अनचाहे ढंग से बदल सकते हैं। जैसे, `ReplaceAll<"fooo", "fo", "f">` बुलाने पर `foo -> fo -> f` हो जाएगा। इसलिए पहले वाली स्ट्रिंग का हिसाब रखना है:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
