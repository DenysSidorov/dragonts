Promise-এর মতো কোনো মোড়ানো (wrapped) টাইপ থাকলে তার ভেতরের টাইপ কীভাবে পাব?

উদাহরণস্বরূপ: আমাদের কাছে `Promise<ExampleType>` থাকলে ExampleType কীভাবে পাব?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> এই প্রশ্নটি [@maciejsikora](https://github.com/maciejsikora)-এর [মূল লেখা](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) থেকে নেওয়া
