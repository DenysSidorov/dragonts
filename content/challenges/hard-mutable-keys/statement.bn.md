উন্নত ইউটিলিটি টাইপ MutableKeys<T> তৈরি করুন, যা সব পরিবর্তনযোগ্য (readonly নয় এমন) কী একটি ইউনিয়নে বাছাই করে।

উদাহরণস্বরূপ:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
