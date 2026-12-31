টাইপ সিস্টেমে Python-এর মতো `any` ফাংশন তৈরি করুন। টাইপটি একটি অ্যারে নেয় এবং অ্যারের কোনো উপাদান সত্য হলে `true` ফেরত দেয়। অ্যারে খালি হলে `false` ফেরত দিন।

উদাহরণস্বরূপ:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
