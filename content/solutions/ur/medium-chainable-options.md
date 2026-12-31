---
id: 12
title: Chainable Options
lang: ur
level: medium
tags: application
origin: ghaiklor
---

## چیلنج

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

## حل

یہ واقعی دلچسپ چیلنج ہے، جو حقیقی دنیا میں بھی کام آتا ہے۔ میں نے خود طرح طرح کے Builder پیٹرن بناتے ہوئے اسے بہت استعمال کیا ہے۔

مصنف ہم سے کیا چاہتے ہیں؟ ہمیں دو میتھڈ `option(key, value)` اور `get()` بنانے ہیں۔ `option(key, value)` کی ہر اگلی کال کو `key` اور `value` کے ٹائپ کی معلومات کہیں جمع کرنی ہیں۔ یہ سلسلہ تب تک چلتا ہے جب تک `get()` میتھڈ کال نہ ہو، جو جمع شدہ معلومات آبجیکٹ ٹائپ کی شکل میں لوٹاتا ہے۔

مصنف کے دیے ہوئے انٹرفیس سے شروع کرتے ہیں:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

ٹائپ کی معلومات جمع کرنے سے پہلے انہیں حاصل کرنا ضروری ہے۔ اس لیے `key` میں `string` اور `value` میں `any` کی جگہ ٹائپ پیرامیٹر رکھتے ہیں، تاکہ TypeScript ان کے ٹائپ infer کر کے ٹائپ پیرامیٹر میں رکھ سکے:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

اچھا! اب ہمارے پاس `key` اور `value` کے ٹائپ کی معلومات ہیں۔ TypeScript، `key` کو سٹرنگ لٹرل ٹائپ اور `value` کو عام ٹائپ کے طور پر infer کرے گا۔ مثلاً `option(‘foo’, 123)` کال کرنے پر ٹائپ `key = ‘foo’` اور `value = number` ہوں گے۔

معلومات تو ہیں، لیکن انہیں رکھیں کہاں؟ ایسی جگہ چاہیے جو کئی میتھڈ کالوں کے دوران اپنی حالت برقرار رکھے۔ یہاں ایسی واحد جگہ خود `Chainable` ٹائپ ہے!

`Chainable` ٹائپ میں ایک نیا ٹائپ پیرامیٹر `O` شامل کرتے ہیں، اور یہ نہ بھولیں کہ ڈیفالٹ طور پر یہ خالی آبجیکٹ ہے:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

اب سب سے دلچسپ حصہ، توجہ دیں! ہم چاہتے ہیں کہ `option(key, value)` خود `Chainable` ٹائپ لوٹائے (ہمیں کالوں کی زنجیر بنانی ہے، ہے نا) لیکن اس کے ٹائپ پیرامیٹر میں جمع شدہ معلومات کے ساتھ۔ جمع کرنے والے میں نئے ٹائپ شامل کرنے کے لیے [انٹرسیکشن ٹائپ](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) استعمال کرتے ہیں:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

تھوڑا سا باقی ہے۔ ہمیں کمپائل کی خرابی “Type ‘K’ is not assignable to type ‘string | number | symbol’.“ مل رہی ہے۔ وجہ یہ ہے کہ ٹائپ پیرامیٹر `K` پر یہ پابندی نہیں کہ وہ `string` ہونا چاہیے:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

سب تیار ہے! اب جب ڈویلپر `get()` میتھڈ کال کرے تو اسے `Chainable` کا ٹائپ پیرامیٹر `O` لوٹانا ہے، جس میں پچھلی `option(key, value)` کالوں سے جمع ہوئی ٹائپ کی معلومات ہیں:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## حوالہ جات

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
