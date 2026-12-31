ٹائپ `Distribute Unions` بنائیں جو یونین والے ڈیٹا ڈھانچے کے ٹائپ کو ایسے تمام ممکنہ ڈیٹا ڈھانچوں کی یونین میں بدلے جن میں کوئی یونین نہ ہو۔ ڈیٹا ڈھانچہ کسی بھی سطح پر نیسٹڈ آبجیکٹ اور ٹپل کا کوئی بھی مجموعہ ہو سکتا ہے۔

مثال کے طور پر:

```ts
type T1 = DistributeUnions<[1 | 2, 'a' | 'b']>
// =>   [1, 'a'] | [2, 'a'] | [1, 'b'] | [2, 'b']

type T2 = DistributeUnions<{ type: 'a', value: number | string } | { type: 'b', value: boolean }>
//  =>  | { type 'a', value: number }
//      | { type 'a', value: string }
//      | { type 'b', value: boolean }

type T3 = DistributeUnions<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17>
//  =>  | [{ value: 'a' },  { x: { y: 2  } }]
//      | [{ value: 'a' },  { x: { y: 3  } }]
//      | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```

سیاق کے لیے، اگر آپ گہرے ڈیٹا ڈھانچے میں کوئی ایک صورت نکالنا چاہیں تو یہ ٹائپ بہت کام آتا ہے:

```ts
type ExcludeDeep<A, B> = Exclude<DistributeUnions<A>, B>

type T0 = ExcludeDeep<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17, [{ value: 'a' },  any]>
//  =>  | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```
