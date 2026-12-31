BuildTuple की मदद से Subtraction टाइप बनाएँ, यानी JavaScript का ` - `।

अगर पहली संख्या घटाई जाने वाली संख्या से छोटी हो, तो परिणाम `never` होना चाहिए।

यह एक सरल संस्करण है।

उदाहरण के लिए

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
