একটি অ্যারে দেওয়া আছে। সেটিকে একটি অবজেক্ট টাইপে রূপান্তর করুন। কী ও মান দুটিই দেওয়া অ্যারের মধ্যে থাকতে হবে।

উদাহরণস্বরূপ:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```
