BuildTuple ব্যবহার করে Subtraction টাইপ তৈরি করুন, অর্থাৎ JavaScript-এর ` - `।

প্রথম সংখ্যাটি যদি বিয়োগ করা সংখ্যার চেয়ে ছোট হয়, ফলাফল হবে `never`।

এটি একটি সরল সংস্করণ।

উদাহরণস্বরূপ

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
