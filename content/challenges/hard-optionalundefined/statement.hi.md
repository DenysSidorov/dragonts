यूटिलिटी टाइप `OptionalUndefined<T, Props>` बनाएँ, जो `T` की उन सभी प्रॉपर्टी को वैकल्पिक बना दे जो `undefined` हो सकती हैं। इसके अलावा दूसरा, वैकल्पिक, जेनेरिक `Props` भी दिया जा सकता है, जिससे बदली जा सकने वाली प्रॉपर्टी सीमित हों।

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
