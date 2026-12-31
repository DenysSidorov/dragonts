`T` से वे प्रॉपर्टी चुनें जिनका टाइप `U` में असाइन नहीं हो सकता।

उदाहरण के लिए

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
