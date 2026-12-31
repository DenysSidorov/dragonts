টাইপ `Absolute` তৈরি করুন, যা string, number বা bigint নেয়। ফলাফল হবে ধনাত্মক সংখ্যার স্ট্রিং

উদাহরণস্বরূপ

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```
