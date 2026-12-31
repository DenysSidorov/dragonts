---
id: 1367
title: Remove Index Signature
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

`RemoveIndexSignature<T>` बनाएँ, जो ऑब्जेक्ट टाइप से इंडेक्स सिग्नेचर हटा दे।

उदाहरण के लिए:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## हल

यहाँ हमारा सामना ऑब्जेक्ट से है। शर्त लगाता हूँ कि आगे मैप्ड टाइप काम आएँगे। लेकिन पहले समस्या को समझकर ज़रूरत पता करते हैं।

हमें ऑब्जेक्ट टाइप से इंडेक्स सिग्नेचर हटाने को कहा गया है। वे कैसे दिखते हैं? `keyof` ऑपरेटर से झाँककर देख सकते हैं।

जैसे, “Bar” नाम के टाइप पर `keyof` लगाने से मिलता है:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

दिलचस्प है, ऑब्जेक्ट की आम कुंजियाँ स्ट्रिंग टाइप लिटरल के रूप में दिखती हैं। जबकि इंडेक्स सिग्नेचर का टाइप बस `number` या `string` जैसा होता है।

इससे मुझे विचार आया कि जो कुंजियाँ टाइप लिटरल नहीं हैं, उन्हें छाँटना है। लेकिन कैसे जाँचें कि टाइप, टाइप लिटरल है या नहीं? समुच्चयों के गुण का इस्तेमाल करके देख सकते हैं कि एक समुच्चय दूसरे का उपसमुच्चय है या नहीं। जैसे, टाइप लिटरल “foo” string को extend करता है, लेकिन इसका उल्टा नहीं, क्योंकि “foo” इतना सीमित है कि सारे string उसमें नहीं आ सकते।

```typescript
"foo" extends string // true
string extends "foo" // false
```

इसी से ऐसा टाइप बनाते हैं जो string और number को छाँटकर केवल टाइप लिटरल छोड़े। पहले `string` वाला मामला जाँचते हैं:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

अगर `T`, `string` है, तो शर्त `true` होती है। `string` मिले तो क्या करें? `never` टाइप लौटाकर उसे छोड़ देते हैं। नहीं तो यही जाँच `number` टाइप के लिए करते हैं:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

अगर `T` न `string` है, न `number` तो? मतलब यह टाइप लिटरल है, इसलिए उसे लौटा देते हैं:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

अब हमारे पास ऐसा रैपर है जो इंडेक्स सिग्नेचर छाँटकर केवल टाइप लिटरल लौटाता है। उसे हर कुंजी पर कैसे लगाएँ? मैप्ड टाइप से!

पहले टाइप की एक कॉपी बनाते हैं:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

कुंजियों पर चलते समय अपने रैपर से उन्हें रीमैप कर सकते हैं। हर कुंजी पर `TypeLiteralOnly` बुलाते हैं:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

इस तरह कुंजियों पर चलते हुए इंडेक्स सिग्नेचर छँट जाते हैं और केवल टाइप लिटरल बचते हैं।

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
