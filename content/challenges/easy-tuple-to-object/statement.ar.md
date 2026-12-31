لديك مصفوفة، حوّلها إلى نوع كائن. يجب أن تكون المفاتيح والقيم من المصفوفة المعطاة.

على سبيل المثال:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```
