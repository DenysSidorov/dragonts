سٹرنگ کا ایک ایرے دیا گیا ہے، ترتیبیں اور مجموعے بنائیں۔ یہ ویڈیو کے [controlsList](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/controlsList) جیسے پراپ ٹائپ کے لیے بھی مفید ہے

```ts
// expected to be `"foo" | "bar" | "baz" | "foo bar" | "foo bar baz" | "foo baz" | "foo baz bar" | "bar foo" | "bar foo baz" | "bar baz" | "bar baz foo" | "baz foo" | "baz foo bar" | "baz bar" | "baz bar foo"`
type Keys = Combination<['foo', 'bar', 'baz']>
```
