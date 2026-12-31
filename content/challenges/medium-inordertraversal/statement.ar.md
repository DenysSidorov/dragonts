نفّذ نسخة الأنواع من اجتياز الشجرة الثنائية بالترتيب الوسطي (inorder).

على سبيل المثال:

```typescript
const tree1 = {
  val: 1,
  left: null,
  right: {
    val: 2,
    left: {
      val: 3,
      left: null,
      right: null,
    },
    right: null,
  },
} as const

type A = InorderTraversal<typeof tree1> // [1, 3, 2]
```
