Array.join کا ٹائپ ورژن بنائیں۔ Join<T, U> ایرے T اور سٹرنگ یا عدد U لیتا ہے اور U سے جڑا ہوا ایرے T لوٹاتا ہے۔

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```
