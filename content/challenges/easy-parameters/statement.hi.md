बिल्ट-इन जेनेरिक Parameters<T> को उसका इस्तेमाल किए बिना बनाएँ।

उदाहरण के लिए:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
