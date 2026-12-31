JavaScript-এ চেইন করা যায় এমন অপশন প্রায়ই ব্যবহৃত হয়। কিন্তু TypeScript-এ এসে আপনি কি এগুলোর সঠিক টাইপ দিতে পারেন?

এই চ্যালেঞ্জে একটি অবজেক্ট বা ক্লাসের (যেটি আপনার পছন্দ) টাইপ দিতে হবে, যা দুটি ফাংশন দেয়: `option(key, value)` ও `get()`। `option`-এ দেওয়া কী ও মান দিয়ে বর্তমান config টাইপ বাড়ানো যায়। চূড়ান্ত ফল পাওয়া যাবে `get` দিয়ে।

উদাহরণস্বরূপ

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

সমস্যাটি সামলাতে js/ts-এর কোনো লজিক লেখার দরকার নেই, শুধু টাইপ স্তরে কাজ করতে হবে।

ধরে নিতে পারেন `key` কেবল `string` নেয় এবং `value` যেকোনো কিছু হতে পারে, যেমন আছে তেমনই রাখুন। একই `key` দুবার দেওয়া হবে না।
