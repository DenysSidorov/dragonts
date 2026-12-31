`T` से वे प्रॉपर्टी चुनें जिनका टाइप `U` में असाइन हो सकता है।

उदाहरण के लिए

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
