एक टाइप `Distribute Unions` बनाएँ, जो यूनियन टाइप वाली डेटा संरचना के टाइप को उन सभी संभव डेटा संरचनाओं के यूनियन में बदल दे जिनमें कोई यूनियन न हो। डेटा संरचना किसी भी स्तर की नेस्टिंग वाले ऑब्जेक्ट और टपल का कोई भी मेल हो सकती है।

उदाहरण के लिए:

```ts
type T1 = DistributeUnions<[1 | 2, 'a' | 'b']>
// =>   [1, 'a'] | [2, 'a'] | [1, 'b'] | [2, 'b']

type T2 = DistributeUnions<{ type: 'a', value: number | string } | { type: 'b', value: boolean }>
//  =>  | { type 'a', value: number }
//      | { type 'a', value: string }
//      | { type 'b', value: boolean }

type T3 = DistributeUnions<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17>
//  =>  | [{ value: 'a' },  { x: { y: 2  } }]
//      | [{ value: 'a' },  { x: { y: 3  } }]
//      | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```

संदर्भ के लिए, गहरी डेटा संरचनाओं में किसी एक मामले को हटाना हो, तो यह टाइप बहुत काम आता है:

```ts
type ExcludeDeep<A, B> = Exclude<DistributeUnions<A>, B>

type T0 = ExcludeDeep<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17, [{ value: 'a' },  any]>
//  =>  | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```
