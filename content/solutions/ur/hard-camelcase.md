---
id: 114
title: CamelCase
lang: ur
level: hard
tags: template-literal
origin: ghaiklor
---

## چیلنج

`CamelCase<T>` بنائیں جو `snake_case` سٹرنگ کو `camelCase` میں بدلے۔

مثال کے طور پر

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## حل

سٹرنگ کے حصے infer کرنے کے لیے ایک عام پیٹرن ہے: ہائفن۔ ہائفن سے پہلے کا سب کچھ سر (head) ہے اور اس کے بعد کا سب کچھ دُم (tail)۔ ان حصوں کو infer کرتے ہیں۔

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

اگر ایسا پیٹرن نہ ہو تو؟ ہم ان پٹ سٹرنگ بغیر بدلے لوٹا دیتے ہیں۔

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

لیکن اگر پیٹرن ہو تو ہائفن ہٹا کر دُم کا پہلا حرف بڑا کرنا ہے۔ یہ بھی نہ بھولیں کہ مزید ذیلی سٹرنگ ہو سکتی ہیں، اس لیے یہ کام ریکرسو طور پر کرتے ہیں۔

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

اب مسئلہ یہ ہے کہ ہم وہ صورتیں نہیں سنبھالتے جہاں دُم پہلے ہی بڑے حرف سے شروع ہو۔ اسے یہ جانچ کر ٹھیک کر سکتے ہیں کہ دُم کو بڑے حرف والی دُم کو تفویض کیا جا سکتا ہے یا نہیں۔

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

اگر دُم پہلے ہی بڑے حرف سے شروع ہو تو کیا کریں؟ ہائفن برقرار رکھنا ہے اور بس اسے چھوڑ کر آگے بڑھنا ہے۔ ظاہر ہے یہ بھی ریکرسو طور پر کرنا ہے۔

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

ہمیں ایسا ٹائپ مل گیا جو ٹیمپلیٹ لٹرل ٹائپ کو "camelCase" بنا سکتا ہے، زبردست!

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
