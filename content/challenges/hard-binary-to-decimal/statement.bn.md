`BinaryToDecimal<S>` তৈরি করুন, যা 0 ও 1 দিয়ে গঠিত নির্দিষ্ট স্ট্রিং টাইপ `S` নেয় এবং `S`-কে বাইনারি ধরলে যে নির্দিষ্ট সংখ্যা টাইপ হয় তা ফেরত দেয়। ধরে নিতে পারেন `S`-এর দৈর্ঘ্য 8 বা তার কম এবং `S` খালি নয়।

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
