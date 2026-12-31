### Defined Partial Record

جب Record یونین ٹائپ کو کلید کے طور پر لے تو صرف چند کلیدوں والا آبجیکٹ نہیں بنایا جا سکتا

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

جب Partial Record یونین ٹائپ کو کلید کے طور پر لے تو یونین کے تمام ارکان کے بغیر بھی آبجیکٹ بنایا جا سکتا ہے، لیکن تمام کلیدیں اور قدریں اختیاری ہو جاتی ہیں اور undefined رہ سکتی ہیں

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

آپ کو ایسا ٹائپ بنانا ہے جو دونوں کی خوبیاں لے: یونین کے تمام ٹائپ کے تمام مجموعے بنائے، تاکہ آبجیکٹ میں موجود کلیدیں استعمال کرنے پر طے شدہ ٹائپ ملیں، اور یونین میں موجود مگر آبجیکٹ میں غائب کلیدیں استعمال کرنے پر خرابی آئے

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
