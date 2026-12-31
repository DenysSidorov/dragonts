बाइनरी ट्री के इन-ऑर्डर ट्रैवर्सल का टाइप संस्करण बनाएँ।

उदाहरण के लिए:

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
