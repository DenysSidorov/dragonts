---
id: 531
title: String to Union
lang: ur
level: medium
tags: union string
origin: ghaiklor
---

## چیلنج

String to Union ٹائپ بنائیں۔ ٹائپ سٹرنگ آرگیومنٹ لیتا ہے۔ نتیجہ ان پٹ کے حروف کی یونین ہونا چاہیے

مثال کے طور پر

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## حل

اس چیلنج میں ہر حرف پر چل کر اسے یونین میں شامل کرنا ہے۔ حروف پر چلنا آسان ہے، وہیں سے شروع کرتے ہیں۔ بس سٹرنگ کے دو حصے infer کرنے ہیں: پہلا حرف اور دُم:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

یہاں ہمیں دو ٹائپ پیرامیٹر `C` اور `T` (بالترتیب حرف اور دُم) ملیں گے۔ حروف پر چلتے رہنے کے لیے ٹائپ کو ریکرسو طور پر کال کر کے اسے دُم دینی ہے:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

اب صرف یونین باقی ہے۔ پہلے حرف کو یونین میں شامل کرنا ہے۔ چونکہ بنیادی صورت میں `StringToUnion` سے `C | never` ملتا ہے، بس `C` کے ساتھ یونین لگا سکتے ہیں:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
