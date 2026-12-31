JavaScript के `Array.slice` फ़ंक्शन को टाइप सिस्टम में बनाएँ। `Slice<Arr, Start, End>` तीन आर्ग्युमेंट लेता है। परिणाम `Arr` का इंडेक्स `Start` से `End` तक का हिस्सा होना चाहिए। ऋणात्मक इंडेक्स अंत से गिने जाते हैं।

उदाहरण के लिए

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
