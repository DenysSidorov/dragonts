نفّذ نسخة الأنواع من Lodash.intersection مع اختلاف بسيط. يأخذ Intersection<T> مصفوفة T تحتوي على عدة مصفوفات أو عناصر من أي نوع بما في ذلك نوع الاتحاد، ويعيد اتحادًا جديدًا يحتوي على كل عناصر التقاطع.

```ts
type Res = Intersection<[[1, 2], [2, 3], [2, 2]]>; // expected to be 2
type Res1 = Intersection<[[1, 2, 3], [2, 3, 4], [2, 2, 3]]>; // expected to be 2 | 3
type Res2 = Intersection<[[1, 2], [3, 4], [5, 6]]>; // expected to be never
type Res3 = Intersection<[[1, 2, 3], [2, 3, 4], 3]>; // expected to be 3
type Res4 = Intersection<[[1, 2, 3], 2 | 3 | 4, 2 | 3]>; // expected to be 2 | 3
type Res5 = Intersection<[[1, 2, 3], 2, 3]>; // expected to be never
```
