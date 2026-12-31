টাইপ সিস্টেমে JavaScript-এর `Array.slice` ফাংশন তৈরি করুন। `Slice<Arr, Start, End>` তিনটি আর্গুমেন্ট নেয়। ফলাফল হবে `Arr`-এর ইনডেক্স `Start` থেকে `End` পর্যন্ত অংশ। ঋণাত্মক ইনডেক্স শেষ থেকে গুনতে হবে।

উদাহরণস্বরূপ

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
