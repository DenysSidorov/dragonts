[lodash का `get` फ़ंक्शन](https://lodash.com/docs/4.17.15#get) JavaScript में नेस्टेड मानों तक पहुँचने का काफ़ी सुविधाजनक साधन है। लेकिन TypeScript में ऐसे फ़ंक्शन इस्तेमाल करने पर टाइप की जानकारी खो जाती है। TS 4.1 में आने वाली [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) सुविधा से `get` को सही टाइप देना संभव हो जाता है। क्या आप इसे बना सकते हैं?

उदाहरण के लिए,

```ts
type Data = {
  foo: {
    bar: {
      value: 'foobar',
      count: 6,
    },
    included: true,
  },
  hello: 'world'
}
  
type A = Get<Data, 'hello'> // 'world'
type B = Get<Data, 'foo.bar.count'> // 6
type C = Get<Data, 'foo.bar'> // { value: 'foobar', count: 6 }
```

इस चुनौती में ऐरे तक पहुँच ज़रूरी नहीं है।
