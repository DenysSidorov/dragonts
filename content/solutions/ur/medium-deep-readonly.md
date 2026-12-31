---
id: 9
title: Deep Readonly
lang: ur
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## چیلنج

جینرک `DeepReadonly<T>` بنائیں جو آبجیکٹ کے ہر پیرامیٹر کو، اور ریکرسو طور پر اس کے ذیلی آبجیکٹ کو بھی، readonly بنائے۔

اس چیلنج میں آپ مان سکتے ہیں کہ ہم صرف آبجیکٹ کے ساتھ کام کر رہے ہیں۔ ایرے، فنکشن، کلاس وغیرہ پر غور کی ضرورت نہیں۔ پھر بھی آپ زیادہ سے زیادہ مختلف صورتیں سنبھال کر خود کو چیلنج کر سکتے ہیں۔

مثال کے طور پر:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## حل

اس چیلنج میں ہمیں وہی [`Readonly<T>`](./easy-readonly.md) ٹائپ بنانا ہے۔ فرق صرف یہ ہے کہ اسے ریکرسو بنانا ہے۔

کلاسیکی طریقے سے شروع کرتے ہیں اور عام [`Readonly<T>`](./easy-readonly.md) ٹائپ بناتے ہیں:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

لیکن جیسا آپ جانتے ہیں، یہ ٹائپ سب کچھ read-only نہیں بناتا، صرف وہ فیلڈ جو گہرائی میں نہیں۔ وجہ یہ ہے کہ جب `T[P]` پرمیٹو نہیں بلکہ آبجیکٹ ہو تو وہ جوں کا توں گزر جاتا ہے اور اس کی پراپرٹیاں read-only نہیں بنتیں۔

اس لیے `T[P]` کی جگہ `DeepReadonly<T>` کا ریکرسو استعمال کرنا ہے۔ ہاں، ریکرشن میں بنیادی صورت نہ بھولیں۔

الگورتھم سادہ ہے۔ اگر `T[P]` آبجیکٹ ہے تو `DeepReadonly` کے ساتھ مزید گہرائی میں جاتے ہیں، ورنہ `T[P]` لوٹاتے ہیں:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## حوالہ جات

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
