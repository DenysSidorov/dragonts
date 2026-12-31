---
id: 18
title: Length of Tuple
lang: hi
level: easy
tags: tuple
origin: ghaiklor
---

## चुनौती

दिए गए टपल के लिए एक जेनेरिक `Length` बनाएँ, जो टपल की लंबाई लेता है

उदाहरण के लिए:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## हल

हम जानते हैं कि JavaScript में ऐरे की लंबाई `length` प्रॉपर्टी से मिलती है। टाइप में भी यही कर सकते हैं:

```ts
type Length<T extends any> = T["length"];
```

लेकिन इस तरह हमें कंपाइल त्रुटि `Type 'length' cannot be used to index type 'T'.` मिलेगी। हम TypeScript को इशारा देकर बता सकते हैं कि हमारे इनपुट टाइप पैरामीटर में `length` प्रॉपर्टी है:

```ts
type Length<T extends { length: number }> = T["length"];
```

लेकिन इस स्थिति में T में ऐरे और स्ट्रिंग दोनों आ जाते हैं। इसकी जगह ऐसे जाँचें कि T एक ऐरे है:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## संदर्भ

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
