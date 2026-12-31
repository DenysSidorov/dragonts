`Replace<S, From, To>` তৈরি করুন, যা দেওয়া স্ট্রিং `S`-এ স্ট্রিং `From`-কে একবার `To` দিয়ে বদলায়

উদাহরণস্বরূপ

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```
