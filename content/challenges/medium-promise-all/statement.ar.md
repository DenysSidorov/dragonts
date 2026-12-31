حدد أنواع الدالة `PromiseAll` التي تقبل مصفوفة من كائنات PromiseLike، ويجب أن تكون القيمة المُعادة `Promise<T>` حيث `T` هي مصفوفة النتائج المحلولة.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
