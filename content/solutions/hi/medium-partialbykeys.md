---
id: 2757
title: PartialByKeys
lang: hi
level: medium
tags: object-keys union
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `PartialByKeys<T, K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें वैकल्पिक बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी वैकल्पिक होनी चाहिए, जैसे सामान्य `Partial<T>` में।

उदाहरण के लिए

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## हल

ठीक है, चुनौती को तीन हिस्सों में बाँटते हैं।

- `T` की वे सभी प्रॉपर्टी निकालें जो `K` में हैं, और उन्हें वैकल्पिक बनाएँ।
- `T` की वे सभी प्रॉपर्टी निकालें जो `K` में नहीं हैं, और उन्हें वैसा ही रखें।
- जवाब पाने के लिए ऊपर के दोनों टाइप मिला दें।

ठीक है, `K` को छोड़कर `T` की सभी प्रॉपर्टी चुनकर नया टाइप कैसे बनाएँ?

सही समझे। TypeScript का दिया `Omit` यूटिलिटी टाइप ले सकते हैं या अपना Omit सहायक टाइप बना सकते हैं।

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

अब `K` की वे सभी प्रॉपर्टी निकालते हैं जो `T` में हैं, और उन्हें वैकल्पिक बनाते हैं। यह [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) से हो सकता है।

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

कमाल है न? अब हल के दोनों हिस्से हमारे पास हैं, उन्हें मिलाते हैं।

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

ध्यान दें कि इससे समस्या अब भी हल नहीं हुई। बने हुए टाइप को ध्यान से देखें, तो `PartialByKeys` से `{...properties} & {...some other properties}` निकलता है। इसलिए अंतिम जवाब के लिए दोनों टाइप को एक ही टाइप में मिलाना होगा।

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
