`PromiseAll` ফাংশনের টাইপ দিন, যা PromiseLike অবজেক্টের অ্যারে নেয়। ফেরত মান হবে `Promise<T>`, যেখানে `T` হলো সম্পন্ন ফলাফলের অ্যারে।

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
