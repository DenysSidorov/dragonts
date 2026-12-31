अगर हमारे पास Promise जैसा कोई लिपटा हुआ (wrapped) टाइप है, तो उसके अंदर का टाइप कैसे पाएँ?

उदाहरण के लिए: अगर हमारे पास `Promise<ExampleType>` है, तो ExampleType कैसे पाएँ?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> यह प्रश्न [@maciejsikora](https://github.com/maciejsikora) के [मूल लेख](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) से लिया गया है
