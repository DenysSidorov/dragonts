জেনেরিক `DeepReadonly<T>` তৈরি করুন, যা অবজেক্টের প্রতিটি প্রপার্টিকে এবং রিকার্সিভভাবে তার ভেতরের অবজেক্টগুলোকেও readonly করে।

এই চ্যালেঞ্জে ধরে নিতে পারেন আমরা কেবল অবজেক্ট নিয়ে কাজ করছি। অ্যারে, ফাংশন, ক্লাস ইত্যাদি বিবেচনার দরকার নেই। তবু যত বেশি সম্ভব ক্ষেত্র সামলে নিজেকে চ্যালেঞ্জ করতে পারেন।

উদাহরণস্বরূপ:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```
