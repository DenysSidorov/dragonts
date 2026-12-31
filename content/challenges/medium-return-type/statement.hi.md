बिल्ट-इन जेनेरिक `ReturnType<T>` को उसका इस्तेमाल किए बिना बनाएँ।

उदाहरण के लिए

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
