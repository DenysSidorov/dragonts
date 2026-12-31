TypeScript की टाइपिंग संरचनात्मक है, फिर भी कभी-कभी कुछ टाइप पर टैग लगाना सुविधाजनक होता है, इस तरह कि ये टैग उन टाइप के मानों को एक-दूसरे में असाइन करने में बाधा न बनें।

जैसे, टैग से आप जाँच सकते हैं कि कोई मान ज़रूरी फ़ंक्शन कॉल से सही क्रम में गुज़रा है:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

एक फ़ंक्शन `Tag<B, T extends string>` लिखें, जो `null` और `undefined` के अलावा कोई टाइप `B` ले और स्ट्रिंग लिटरल टाइप `T` से चिह्नित टाइप लौटाए।

चिह्नित टाइप और उनके मूल टाइप एक-दूसरे में असाइन होने चाहिए:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

जिस टाइप पर पहले से टैग हो, उस पर नया टैग लगाने पर वह टैग की सूची के अंत में जुड़ना चाहिए:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

टाइप के टैग जाँचने के लिए कुछ फ़ंक्शन जोड़ें।

`GetTags<B>` टाइप `B` के सभी टैग की सूची देता है:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` जाँचता है कि टाइप `B` पर टैग `T` है या नहीं (और `true` या `false` लौटाता है):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` जाँचता है कि टाइप `B` पर टपल `T` के टैग लगातार क्रम में हैं या नहीं:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` जाँचता है कि टाइप `B` के सभी टैग की सूची ठीक टपल `T` के बराबर है या नहीं:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

अंत में, टाइप `UnTag<B>` जोड़ें, जो टाइप `B` से सभी टैग हटा दे:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
