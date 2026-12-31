lodash-এর `_.flip`-এর টাইপ সংস্করণ তৈরি করুন।

টাইপ `FlipArguments<T>` একটি ফাংশন টাইপ `T` চায় এবং নতুন একটি ফাংশন টাইপ ফেরত দেয়, যার রিটার্ন টাইপ T-এর মতোই কিন্তু প্যারামিটারগুলো উল্টো ক্রমে।

উদাহরণস্বরূপ:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
