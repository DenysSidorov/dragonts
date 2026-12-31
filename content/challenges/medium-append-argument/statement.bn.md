দেওয়া ফাংশন টাইপ `Fn` ও যেকোনো টাইপ `A`-এর জন্য (এখানে “যেকোনো” মানে আমরা টাইপটি সীমিত করছি না, any টাইপের কথা বলছি না 😉) একটি জেনেরিক টাইপ তৈরি করুন, যা প্রথম আর্গুমেন্ট হিসেবে `Fn` ও দ্বিতীয় হিসেবে `A` নেবে এবং এমন ফাংশন টাইপ `G` দেবে যা `Fn`-এর মতোই, শুধু শেষে আর্গুমেন্ট `A` যোগ হয়েছে।

উদাহরণস্বরূপ,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> এই প্রশ্নটি [@maciejsikora](https://github.com/maciejsikora)-এর [মূল লেখা](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) থেকে নেওয়া
