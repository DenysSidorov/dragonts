TypeScript का टाइप सिस्टम संरचनात्मक है, लेकिन कभी-कभी आप चाहते हैं कि फ़ंक्शन केवल पहले से परिभाषित कुछ अनोखे ऑब्जेक्ट ही ले (जैसे नॉमिनल टाइप सिस्टम में), न कि हर वह ऑब्जेक्ट जिसमें ज़रूरी फ़ील्ड हों।

ऐसा टाइप बनाएँ जो एक ऑब्जेक्ट ले और उसे तथा उसके अंदर गहराई तक नेस्टेड सभी ऑब्जेक्ट को अनोखा बना दे, साथ ही सभी ऑब्जेक्ट की स्ट्रिंग और संख्या वाली कुंजियाँ और उन कुंजियों की सभी प्रॉपर्टी के मान बनाए रखे।

मूल टाइप और बना हुआ अनोखा टाइप एक-दूसरे में असाइन होने चाहिए, लेकिन एक जैसे (identical) नहीं होने चाहिए।

उदाहरण के लिए,

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
