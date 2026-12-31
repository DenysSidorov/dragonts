`PromiseAll` फ़ंक्शन को टाइप दें, जो PromiseLike ऑब्जेक्ट का ऐरे लेता है। लौटाया गया मान `Promise<T>` होना चाहिए, जहाँ `T` पूरे हुए परिणामों का ऐरे है।

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
