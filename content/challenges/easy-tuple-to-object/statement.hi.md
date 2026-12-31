दिए गए ऐरे को एक ऑब्जेक्ट टाइप में बदलें। कुंजी और मान दोनों दिए गए ऐरे से होने चाहिए।

उदाहरण के लिए:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```
