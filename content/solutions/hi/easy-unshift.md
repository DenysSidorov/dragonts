---
id: 3060
title: Unshift
lang: hi
level: easy
tags: array
origin: ghaiklor
---

## चुनौती

`Array.unshift` का टाइप संस्करण बनाएँ

उदाहरण के लिए:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## हल

इसमें [Push चुनौती](./easy-push.md) से बहुत कुछ मिलता-जुलता है। वहाँ हमने ऐरे के सभी एलिमेंट पाने के लिए वैरिएडिक टपल टाइप इस्तेमाल किए थे।

यहाँ भी लगभग वही करते हैं, बस क्रम अलग है। पहले आए हुए ऐरे के सभी एलिमेंट लेते हैं:

```typescript
type Unshift<T, U> = [...T];
```

इस कोड से हमें कंपाइल त्रुटि “A rest element type must be an array type” मिलती है। टाइप पैरामीटर पर सीमा जोड़कर इसे ठीक करते हैं:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

अब हमारे पास वही ऐरे है जो आया था। बस टपल की शुरुआत में एक एलिमेंट जोड़ना है। वही करते हैं:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

इस तरह हमने टाइप सिस्टम में “unshift” फ़ंक्शन बना लिया!

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
