---
id: 3326
title: BEM Style String
lang: hi
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## चुनौती

Block, Element, Modifier पद्धति (BEM) CSS में क्लास के नाम रखने का एक लोकप्रिय तरीका है।

जैसे, ब्लॉक कंपोनेंट को `btn` लिखा जाता है, ब्लॉक पर निर्भर एलिमेंट को `btn__price`, और ब्लॉक की शैली बदलने वाले मॉडिफ़ायर को `btn--big` या `btn__price--warning`।

`BEM<B, E, M>` बनाएँ, जो इन तीन पैरामीटर से स्ट्रिंग का यूनियन बनाए। यहाँ `B` स्ट्रिंग लिटरल है, और `E` और `M` स्ट्रिंग के ऐरे हैं (खाली भी हो सकते हैं)।

## हल

इस चुनौती में हमें नियमों के अनुसार एक ख़ास स्ट्रिंग बनानी है। नियम 3 हैं: Block, Element और Modifier। हल को सरल दिखाने के लिए मेरा सुझाव है कि इन्हें तीन अलग टाइप में बाँट दें।

पहले से शुरू करते हैं, यानी Block से:

```typescript
type Block<B extends string> = any;
```

यह काफ़ी सरल है, क्योंकि यहाँ बस इनपुट टाइप पैरामीटर वाला टेम्पलेट लिटरल टाइप लौटाना है:

```typescript
type Block<B extends string> = `${B}`;
```

अगला है Element। यह Block जैसा सीधा टेम्पलेट लिटरल टाइप नहीं है, क्योंकि एलिमेंट का ऐरे खाली भी हो सकता है। इसलिए जाँचना है कि ऐरे खाली नहीं है, और तभी स्ट्रिंग बनानी है। हम जानते हैं कि खाली ऐरे पर `T[number]` से `never` टाइप मिलता है, इसलिए कंडीशनल टाइप से यह जाँच सकते हैं:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

अगर एलिमेंट का ऐरे खाली है, तो बस खाली लिटरल टाइप लौटाते हैं (उपसर्ग `__` वाली स्ट्रिंग की ज़रूरत नहीं):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

जब पता चल जाए कि ऐरे खाली नहीं है, तो उपसर्ग `__` जोड़कर उन एलिमेंट को टेम्पलेट लिटरल टाइप में मिलाना है:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

यही तर्क आख़िरी, यानी Modifier पर लगाते हैं। अगर मॉडिफ़ायर का ऐरे खाली है, तो खाली लिटरल टाइप लौटाएँ। नहीं तो उपसर्ग के साथ मॉडिफ़ायर का यूनियन लौटाएँ:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

अब बस इन 3 टाइप को अपने शुरुआती टाइप में मिलाना है:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

सभी 4 टाइप सहित पूरा हल ऐसा दिखता है:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
