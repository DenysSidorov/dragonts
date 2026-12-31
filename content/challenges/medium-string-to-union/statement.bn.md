String to Union টাইপ তৈরি করুন। টাইপটি স্ট্রিং আর্গুমেন্ট নেয়। ফলাফল হবে ইনপুটের অক্ষরগুলোর ইউনিয়ন

উদাহরণস্বরূপ

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
