TypeScript کا ٹائپ سسٹم ساخت پر مبنی ہے، لیکن کبھی کبھی آپ چاہتے ہیں کہ فنکشن صرف پہلے سے طے شدہ منفرد آبجیکٹ قبول کرے (جیسے نامی ٹائپ سسٹم میں)، نہ کہ کوئی بھی آبجیکٹ جس میں مطلوبہ فیلڈ ہوں۔

ایک ٹائپ بنائیں جو آبجیکٹ لے اور اسے اور اس کے اندر گہرائی تک موجود تمام آبجیکٹ کو منفرد بنائے، جبکہ تمام آبجیکٹ کی سٹرنگ اور عددی کلیدیں اور ان کلیدوں پر تمام پراپرٹیوں کی قدریں برقرار رہیں۔

اصل ٹائپ اور بننے والا منفرد ٹائپ ایک دوسرے کو تفویض کیے جا سکنے چاہییں، لیکن بالکل یکساں نہیں ہونے چاہییں۔

مثال کے طور پر،

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
