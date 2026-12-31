[lodash-এর `get` ফাংশন](https://lodash.com/docs/4.17.15#get) JavaScript-এ নেস্টেড মান পড়ার বেশ সুবিধাজনক সহায়ক। কিন্তু TypeScript-এ এমন ফাংশন ব্যবহার করলে টাইপের তথ্য হারিয়ে যায়। TS 4.1-এ আসতে যাওয়া [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) সুবিধা দিয়ে `get`-এর সঠিক টাইপ দেওয়া সম্ভব হয়। আপনি কি এটি তৈরি করতে পারেন?

উদাহরণস্বরূপ,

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

এই চ্যালেঞ্জে অ্যারে পড়ার সুবিধা দরকার নেই।
