---
id: 12
title: Chainable Options
lang: hi
level: medium
tags: application
origin: ghaiklor
---

## चुनौती

JavaScript में चेन किए जा सकने वाले विकल्प आम हैं। लेकिन TypeScript पर आने के बाद, क्या आप उन्हें सही टाइप दे सकते हैं?

इस चुनौती में आपको एक ऑब्जेक्ट या क्लास, जो भी आप चाहें, को टाइप देना है, जो दो फ़ंक्शन दे: `option(key, value)` और `get()`। `option` में आप दी गई कुंजी और मान से मौजूदा config टाइप को बढ़ा सकते हैं। अंतिम परिणाम `get` से मिलना चाहिए।

उदाहरण के लिए

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

इस समस्या के लिए js/ts का कोई लॉजिक लिखने की ज़रूरत नहीं है, केवल टाइप के स्तर पर काम करना है।

आप मान सकते हैं कि `key` केवल `string` लेता है और `value` कुछ भी हो सकता है, उसे वैसा ही छोड़ दें। एक ही `key` दो बार नहीं दी जाएगी।

## हल

यह सचमुच दिलचस्प चुनौती है, जो असल दुनिया में भी काम आती है। मैंने ख़ुद तरह-तरह के Builder पैटर्न बनाते समय इसे बहुत इस्तेमाल किया है।

लेखक हमसे क्या चाहते हैं? हमें दो मेथड `option(key, value)` और `get()` बनानी हैं। `option(key, value)` की हर अगली कॉल को `key` और `value` के टाइप की जानकारी कहीं जमा करनी है। यह तब तक चलता है जब तक मेथड `get()` न बुलाई जाए, जो जमा की गई जानकारी को ऑब्जेक्ट टाइप के रूप में लौटाती है।

लेखक के दिए इंटरफ़ेस से शुरू करते हैं:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

टाइप की जानकारी जमा करने से पहले उसे पाना ज़रूरी है। इसलिए `key` में `string` और `value` में `any` की जगह टाइप पैरामीटर रखते हैं, ताकि TypeScript उनके टाइप infer करके टाइप पैरामीटर में रख सके:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

बढ़िया! अब हमारे पास `key` और `value` के टाइप की जानकारी है। TypeScript `key` को स्ट्रिंग लिटरल टाइप और `value` को सामान्य टाइप के रूप में infer करेगा। जैसे, `option(‘foo’, 123)` बुलाने पर टाइप `key = ‘foo’` और `value = number` होंगे।

जानकारी तो है, लेकिन उसे रखें कहाँ? ऐसी जगह चाहिए जो अलग-अलग मेथड कॉल के बीच अपनी स्थिति बनाए रखे। यहाँ ऐसी जगह केवल ख़ुद `Chainable` टाइप है!

`Chainable` टाइप में एक नया टाइप पैरामीटर `O` जोड़ते हैं, और यह न भूलें कि डिफ़ॉल्ट रूप से वह खाली ऑब्जेक्ट है:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

अब सबसे दिलचस्प हिस्सा, ध्यान दें! हम चाहते हैं कि `option(key, value)` ख़ुद `Chainable` टाइप लौटाए (हमें कॉल की चेन बनानी है, है न), लेकिन उसके टाइप पैरामीटर में जमा जानकारी के साथ। संचायक में नए टाइप जोड़ने के लिए [इंटरसेक्शन टाइप](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) इस्तेमाल करते हैं:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

थोड़ा-सा बाकी है। हमें कंपाइल त्रुटि “Type ‘K’ is not assignable to type ‘string | number | symbol’.“ मिल रही है। वजह यह है कि टाइप पैरामीटर `K` पर यह सीमा नहीं है कि वह `string` होना चाहिए:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

सब तैयार है! अब जब डेवलपर `get()` मेथड बुलाए, तो उसे `Chainable` का टाइप पैरामीटर `O` लौटाना है, जिसमें पिछली `option(key, value)` कॉल से जमा हुई टाइप की जानकारी है:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## संदर्भ

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
