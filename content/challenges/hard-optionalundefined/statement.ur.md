یوٹیلیٹی ٹائپ `OptionalUndefined<T, Props>` بنائیں جو `T` کی وہ تمام پراپرٹیاں اختیاری بنائے جو `undefined` ہو سکتی ہیں۔ اس کے علاوہ ایک دوسرا، اختیاری، جینرک `Props` دے کر بتایا جا سکتا ہے کہ کون سی پراپرٹیاں بدلی جا سکتی ہیں۔

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
