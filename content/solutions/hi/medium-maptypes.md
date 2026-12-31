---
id: 5821
title: MapTypes
lang: hi
level: medium
tags: map object utils
origin: ghaiklor
---

## चुनौती

`MapTypes<T, R>` बनाएँ, जो ऑब्जेक्ट T के टाइप को टाइप R में बताए गए दूसरे टाइप में बदले, जहाँ R की संरचना यह है

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### उदाहरण:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

ध्यान रखें कि उपयोगकर्ता टाइप का यूनियन भी दे सकता है:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

अगर टाइप हमारे मैप में नहीं है, तो उसे वैसा ही छोड़ दें:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## हल

चुनौती में ऑब्जेक्ट टाइप हैं, यानी मैप्ड टाइप काम आएँगे! ऑब्जेक्ट पर चलकर मानों के टाइप को एक से दूसरे में बदलना है।

जिस टाइप को बनाना है, उसके खाली रूप से शुरू करते हैं:

```typescript
type MapTypes<T, R> = any;
```

टाइप पैरामीटर `T` में वह ऑब्जेक्ट टाइप है जिसे मैप करना है, और `R` में मैपिंग है। मैपिंग के इंटरफ़ेस को टाइप पैरामीटर `R` पर जेनेरिक सीमा के रूप में परिभाषित करते हैं:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

मैपिंग करने से पहले ऐसे सरल मैप्ड टाइप से शुरू करते हैं जो इनपुट टाइप `T` को कॉपी करे:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

अब ऑब्जेक्ट टाइप को “कॉपी” करने वाला टाइप होने पर हम मैपिंग जोड़ना शुरू कर सकते हैं। पहले चुनौती के अनुसार जाँचते हैं कि मान का टाइप `mapFrom` के टाइप से मेल खाता है या नहीं:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

मेल हो, तो मान के टाइप को `mapTo` के टाइप से बदलना है:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

नहीं तो, चुनौती के अनुसार मान का टाइप बिना मैपिंग के लौटाना है:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

इस समय यूनियन से जुड़े एक टेस्ट को छोड़कर सभी पास हैं। चुनौती में बताया गया है कि मैपिंग को ऑब्जेक्ट के यूनियन के रूप में भी दिया जा सकता है।

इसलिए ख़ुद मैपिंग पर भी चलना है। इसके लिए `R['mapTo']` को कंडीशनल टाइप से बदलने से शुरू कर सकते हैं। TypeScript में कंडीशनल टाइप वितरणशील हैं, यानी वे यूनियन के हर आइटम पर चलते हैं। लेकिन यह केवल उस टाइप पर लागू है जो कंडीशनल टाइप की शुरुआत में है। इसलिए टाइप पैरामीटर `R` से शुरू करते हैं और मान के टाइप से मेल जाँचते हैं:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

वितरणशील कंडीशनल टाइप `R` पर चलेंगे, और अगर कहीं मान के टाइप `T[P]` से मेल हो, तो मैपिंग लौटाते हैं:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
