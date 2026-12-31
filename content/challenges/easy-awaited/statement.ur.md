اگر ہمارے پاس Promise جیسا لپٹا ہوا (wrapped) ٹائپ ہو تو اس کے اندر موجود ٹائپ کیسے حاصل کریں؟

مثال کے طور پر: اگر ہمارے پاس `Promise<ExampleType>` ہے تو ExampleType کیسے حاصل کریں؟

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> یہ سوال [@maciejsikora](https://github.com/maciejsikora) کے [اصل مضمون](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) سے لیا گیا ہے
