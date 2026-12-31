ایک ایرے دیا گیا ہے، اسے آبجیکٹ ٹائپ میں بدلیں۔ کلید اور قدر دونوں دیے گئے ایرے میں سے ہونی چاہییں۔

مثال کے طور پر:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```
