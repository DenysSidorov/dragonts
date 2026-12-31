জেনেরিক DeepMutable<T> তৈরি করুন, যা অবজেক্টের প্রতিটি প্রপার্টিকে এবং রিকার্সিভভাবে তার ভেতরের অবজেক্টগুলোকেও পরিবর্তনযোগ্য করে।

উদাহরণস্বরূপ

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

এই চ্যালেঞ্জে ধরে নিতে পারেন আমরা কেবল অবজেক্ট নিয়ে কাজ করছি। অ্যারে, ফাংশন, ক্লাস ইত্যাদি বিবেচনার দরকার নেই। তবু যত বেশি সম্ভব ক্ষেত্র সামলে নিজেকে চ্যালেঞ্জ করতে পারেন।
