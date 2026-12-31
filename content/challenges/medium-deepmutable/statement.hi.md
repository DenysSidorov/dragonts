एक जेनेरिक DeepMutable<T> बनाएँ, जो ऑब्जेक्ट की हर प्रॉपर्टी को, और रिकर्सिव रूप से उसके अंदर के ऑब्जेक्ट को भी, बदलने योग्य बना दे।

उदाहरण के लिए

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

इस चुनौती में आप मान सकते हैं कि हमारा काम केवल ऑब्जेक्ट से है। ऐरे, फ़ंक्शन, क्लास आदि पर ध्यान देने की ज़रूरत नहीं है। फिर भी आप ज़्यादा से ज़्यादा मामले सँभालकर ख़ुद को चुनौती दे सकते हैं।
