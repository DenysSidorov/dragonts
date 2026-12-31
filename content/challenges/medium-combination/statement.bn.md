স্ট্রিংয়ের একটি অ্যারে দেওয়া আছে। বিন্যাস ও সমাবেশ বের করুন। ভিডিওর [controlsList](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/controlsList)-এর মতো প্রপ টাইপেও এটি কাজে লাগে

```ts
// expected to be `"foo" | "bar" | "baz" | "foo bar" | "foo bar baz" | "foo baz" | "foo baz bar" | "bar foo" | "bar foo baz" | "bar baz" | "bar baz foo" | "baz foo" | "baz foo bar" | "baz bar" | "baz bar foo"`
type Keys = Combination<['foo', 'bar', 'baz']>
```
