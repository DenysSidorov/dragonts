اگرچہ TypeScript کی ٹائپنگ ساخت پر مبنی ہے، پھر بھی کبھی کبھی کچھ ٹائپ پر ٹیگ لگانا آسان ہوتا ہے، اس طرح کہ ٹیگ ان ٹائپ کی قدروں کو ایک دوسرے کو تفویض کرنے میں رکاوٹ نہ بنیں۔

مثلاً ٹیگ کی مدد سے آپ جانچ سکتے ہیں کہ کوئی قدر ضروری فنکشنوں کی کالوں سے درست ترتیب میں گزری ہے:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

ایک فنکشن `Tag<B, T extends string>` لکھیں جو `null` اور `undefined` کے سوا کوئی بھی ٹائپ `B` لے اور سٹرنگ لٹرل ٹائپ `T` سے نشان زد ٹائپ لوٹائے۔

نشان زد ٹائپ اور ان کے اصل ٹائپ ایک دوسرے کو تفویض کیے جا سکنے چاہییں:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

جس ٹائپ پر پہلے سے ٹیگ ہو، اس پر نیا ٹیگ لگانے سے وہ ٹائپ کے تمام ٹیگوں کی فہرست کے آخر میں شامل ہونا چاہیے:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

ٹائپ کے ٹیگ جانچنے کے لیے کچھ فنکشن شامل کریں۔

`GetTags<B>` ٹائپ `B` کے تمام ٹیگوں کی فہرست دیتا ہے:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` جانچتا ہے کہ ٹائپ `B` پر ٹیگ `T` لگا ہے یا نہیں (اور `true` یا `false` لوٹاتا ہے):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` جانچتا ہے کہ ٹائپ `B` پر ٹپل `T` کے ٹیگ یکے بعد دیگرے لگے ہیں یا نہیں:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` جانچتا ہے کہ ٹائپ `B` کے تمام ٹیگوں کی فہرست بالکل ٹپل `T` کے برابر ہے یا نہیں:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

آخر میں ٹائپ `UnTag<B>` شامل کریں جو ٹائپ `B` سے تمام ٹیگ ہٹا دے:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
