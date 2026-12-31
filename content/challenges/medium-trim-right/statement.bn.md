`TrimRight<T>` তৈরি করুন, যা একটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং শেষের ফাঁকা জায়গা সরিয়ে নতুন স্ট্রিং ফেরত দেয়।

উদাহরণস্বরূপ:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```
