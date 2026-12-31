---
id: 2946
title: ObjectEntries
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

`Object.entries` का टाइप संस्करण बनाएँ

उदाहरण के लिए

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## हल

समस्या देखकर विचार आता है कि [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) से ऑब्जेक्ट की हर कुंजी पर चलें और हर कुंजी के लिए `[key, typeof key]` बनाएँ।

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

अंत में, बने हुए टाइप को यूनियन में बदलने के लिए बस आख़िर में `keyof T` लगा देंगे।

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

आप पूछेंगे कि `keyof T` लगाने से यूनियन कैसे बनता है? मान लीजिए आपके पास यह ऑब्जेक्ट है:

```ts
const obj = {
  foo: "bar",
};
```

`foo` प्रॉपर्टी तक पहुँचने के लिए डॉट ऑपरेटर (`obj.foo`) या वर्गाकार कोष्ठक (`obj["foo"]`) इस्तेमाल कर सकते हैं।

ऊपर के हल में भी यही तरकीब है। चूँकि `keyof T`, `T` की कोई भी कुंजी हो सकती है, TypeScript सभी संभव परिणाम बनाकर उन्हें यूनियन टाइप में बदल देता है।

अपनी समस्या पर लौटें तो कुछ टेस्ट पास हो गए हैं। जो टेस्ट विफल हैं उन्हें ध्यान से देखने पर पता चलता है:

- सभी वैकल्पिक कुंजियों को अनिवार्य बनाना है। यह "Mapping Modifier" से हो सकता है।
- `Partial` टाइप किसी टाइप में undefined जोड़ देता है, इसलिए उसका ध्यान रखना है।

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
