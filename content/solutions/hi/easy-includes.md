---
id: 898
title: Includes
lang: hi
level: easy
tags: array
origin: ghaiklor
---

## चुनौती

JavaScript के `Array.includes` फ़ंक्शन को टाइप सिस्टम में बनाएँ। टाइप दो आर्ग्युमेंट लेता है। परिणाम बूलियन `true` या `false` होना चाहिए।

उदाहरण के लिए:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## हल

हम ऐसा टाइप लिखने से शुरू करते हैं जो दो आर्ग्युमेंट लेता है: `T` (एक टपल) और `U` (जिसे हम खोज रहे हैं)।

```typescript
type Includes<T, U> = never;
```

टपल में कुछ खोजने से पहले उसे यूनियन में “बदलना” आसान रहता है। इसके लिए हम इंडेक्स्ड टाइप इस्तेमाल कर सकते हैं। `T[number]` लिखने पर TypeScript `T` के सभी एलिमेंट का यूनियन लौटाता है। जैसे, अगर `T = [1, 2, 3]` है, तो `T[number]` से `1 | 2 | 3` मिलेगा।

```typescript
type Includes<T, U> = T[number];
```

लेकिन एक त्रुटि आती है: “Type ‘number’ cannot be used to index type ‘T’”। वजह यह है कि `T` पर कोई सीमा नहीं है। हमें TypeScript को बताना होगा कि `T` एक ऐरे है।

```typescript
type Includes<T extends unknown[], U> = T[number];
```

अब हमारे पास एलिमेंट का यूनियन है। कैसे जाँचें कि कोई एलिमेंट यूनियन में है? हम `extends` से जाँच सकते हैं कि `U`, `T[number]` में है या नहीं, और अगर है, तो true लौटा सकते हैं।

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
