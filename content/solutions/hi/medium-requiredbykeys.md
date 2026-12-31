---
id: 2759
title: RequiredByKeys
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `RequiredByKeys<T,  K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें अनिवार्य बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी अनिवार्य होनी चाहिए, जैसे सामान्य `Required<T>` में।

उदाहरण के लिए

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## हल

चुनौती कहती है कि `K` में मौजूद सभी प्रॉपर्टी को अनिवार्य बनाना है। तो पहले ये सभी प्रॉपर्टी निकालते हैं।

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

ध्यान दें कि ऊपर हमने `-?` इस्तेमाल किया है। इसे [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers) कहते हैं। यह TypeScript को बताता है कि किसी भी प्रॉपर्टी पर वैकल्पिक मॉडिफ़ायर `?` नहीं चाहिए।

अब **अनिवार्य** प्रॉपर्टी हमारे पास हैं, तो वे सभी प्रॉपर्टी निकालते हैं जिन्हें छूना नहीं है। ये वे प्रॉपर्टी हैं जो `K` में नहीं हैं।

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

हल के दोनों हिस्से हमारे पास हैं, तो उन्हें एक ही टाइप में मिलाते हैं।

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
