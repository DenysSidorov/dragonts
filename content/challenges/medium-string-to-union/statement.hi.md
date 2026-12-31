String to Union टाइप बनाएँ। टाइप स्ट्रिंग आर्ग्युमेंट लेता है। परिणाम इनपुट के अक्षरों का यूनियन होना चाहिए

उदाहरण के लिए

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
