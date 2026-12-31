---
id: 2852
title: OmitByType
lang: hi
level: medium
tags: object
origin: ghaiklor
---

## चुनौती

`T` से वे प्रॉपर्टी चुनें जिनका टाइप `U` में असाइन नहीं हो सकता।

उदाहरण के लिए

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## हल

इस चुनौती का उदाहरण पहले ही इशारा देता है कि मैप्ड टाइप के साथ काम करना है। एक ऑब्जेक्ट टाइप से दूसरा बनाना है, जो पहले का उपसमुच्चय हो।

जिस टाइप को बनाना है, उसके खाली रूप से शुरू करेंगे:

```typescript
type OmitByType<T, U> = any;
```

लक्ष्य उपसमुच्चय बनाना है, इसलिए पूरे ऑब्जेक्ट की कॉपी से शुरू करते हैं। यह मैप्ड टाइप वाला क्लासिक तरीका है:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

यहाँ टाइप पैरामीटर `T` की सभी प्रॉपर्टी पर चलकर उन्हें नए ऑब्जेक्ट टाइप में डाला जा रहा है। इस तरह हमें कॉपी मिलती है।

अब कुछ प्रॉपर्टी को किसी तरह छाँटना है। इसके लिए रीमैपिंग इस्तेमाल कर सकते हैं। जाँचना है कि मान का टाइप दिए गए टाइप से मेल खाता है या नहीं:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

अगर मान का टाइप टाइप पैरामीटर `U` से मेल खाता है, तो `never` टाइप लौटाना है। तब वह प्रॉपर्टी नए ऑब्जेक्ट में नहीं आएगी। लेकिन अगर टाइप मेल नहीं खाते, तो प्रॉपर्टी को ज्यों का त्यों लौटाना है:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
