فنکشن `PromiseAll` کو ٹائپ دیں جو PromiseLike آبجیکٹ کا ایرے لیتا ہے۔ لوٹائی جانے والی قدر `Promise<T>` ہونی چاہیے جہاں `T` مکمل ہوئے نتائج کا ایرے ہے۔

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
