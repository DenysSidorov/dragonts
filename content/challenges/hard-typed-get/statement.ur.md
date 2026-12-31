[lodash کا `get` فنکشن](https://lodash.com/docs/4.17.15#get) JavaScript میں نیسٹڈ قدروں تک پہنچنے کا کافی آسان مددگار ہے۔ لیکن TypeScript میں ایسے فنکشن استعمال کرنے سے ٹائپ کی معلومات ضائع ہو جاتی ہیں۔ TS 4.1 میں آنے والی سہولت [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) کے ساتھ `get` کو درست ٹائپ دینا ممکن ہو جاتا ہے۔ کیا آپ اسے بنا سکتے ہیں؟

مثال کے طور پر،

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

اس چیلنج میں ایرے تک رسائی ضروری نہیں۔
