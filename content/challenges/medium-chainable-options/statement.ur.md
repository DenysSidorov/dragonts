JavaScript میں چین کیے جا سکنے والے آپشن عام ہیں۔ لیکن TypeScript پر آ کر کیا آپ انہیں درست ٹائپ دے سکتے ہیں؟

اس چیلنج میں آپ کو ایک آبجیکٹ یا کلاس کو (جو آپ چاہیں) ٹائپ دینا ہے جو دو فنکشن دے: `option(key, value)` اور `get()`۔ `option` میں آپ دی گئی کلید اور قدر سے موجودہ config ٹائپ کو بڑھا سکتے ہیں۔ آخری نتیجہ ہمیں `get` سے ملنا چاہیے۔

مثال کے طور پر

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

مسئلے کے لیے آپ کو js/ts کی کوئی منطق لکھنے کی ضرورت نہیں، صرف ٹائپ کی سطح پر کام کرنا ہے۔

آپ مان سکتے ہیں کہ `key` صرف `string` قبول کرتا ہے اور `value` کچھ بھی ہو سکتا ہے، اسے جوں کا توں رہنے دیں۔ ایک ہی `key` دو بار نہیں دی جائے گی۔
