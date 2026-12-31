एक टाइप बनाएँ, जो इंटरफ़ेस में नया फ़ील्ड जोड़े। टाइप तीन आर्ग्युमेंट लेता है। परिणाम नए फ़ील्ड वाला ऑब्जेक्ट होना चाहिए।

उदाहरण के लिए

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```
