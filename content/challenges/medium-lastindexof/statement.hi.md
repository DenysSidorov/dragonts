`Array.lastIndexOf` का टाइप संस्करण बनाएँ। `LastIndexOf<T, U>` ऐरे `T` और कोई भी `U` लेता है और ऐरे `T` में आख़िरी `U` का इंडेक्स लौटाता है

उदाहरण के लिए:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
