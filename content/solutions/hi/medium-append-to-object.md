---
id: 527
title: Append to Object
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

एक टाइप बनाएँ, जो इंटरफ़ेस में नया फ़ील्ड जोड़े। टाइप तीन आर्ग्युमेंट लेता है। परिणाम नए फ़ील्ड वाला ऑब्जेक्ट होना चाहिए।

उदाहरण के लिए

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## हल

TypeScript में ऑब्जेक्ट या इंटरफ़ेस बदलने के लिए आम तौर पर इंटरसेक्शन टाइप काम आते हैं। यह चुनौती भी अपवाद नहीं है। मैंने ऐसा टाइप लिखने की कोशिश की जो पूरा `T` और नई प्रॉपर्टी वाला एक ऑब्जेक्ट ले:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

अफ़सोस, यह हल टेस्ट पास नहीं करता। उन्हें इंटरसेक्शन नहीं, सपाट टाइप चाहिए। इसलिए ऐसा ऑब्जेक्ट टाइप लौटाना है जिसमें सभी प्रॉपर्टी और हमारी नई प्रॉपर्टी हो। मैं `T` की प्रॉपर्टी को मैप करने से शुरू करूँगा:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

अब `T` की प्रॉपर्टी में अपनी नई प्रॉपर्टी `U` जोड़नी है। आसान है, तरकीब यह है: `in` ऑपरेटर को यूनियन देने से आपको कोई नहीं रोकता:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

इस तरह हमें `T` की सभी प्रॉपर्टी और `U` की प्रॉपर्टी मिलेंगी, ठीक वही जो चाहिए। अब `U` पर सीमा जोड़कर छोटी-मोटी त्रुटियाँ ठीक करते हैं:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

अब TypeScript केवल यह बात नहीं सँभाल पाता कि `P`, `T` में न भी हो, क्योंकि `P`, `T` और `U` का यूनियन है। हमें यह मामला सँभालना है: अगर `P`, `T` से है, तो `T[P]` लें, नहीं तो `V` दें:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
