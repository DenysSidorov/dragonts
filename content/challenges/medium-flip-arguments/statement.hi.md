lodash के `_.flip` का टाइप संस्करण बनाएँ।

टाइप `FlipArguments<T>` को फ़ंक्शन टाइप `T` चाहिए, और यह एक नया फ़ंक्शन टाइप लौटाता है जिसका रिटर्न टाइप T जैसा है लेकिन पैरामीटर उल्टे क्रम में हैं।

उदाहरण के लिए:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
