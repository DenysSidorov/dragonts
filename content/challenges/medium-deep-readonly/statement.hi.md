एक जेनेरिक `DeepReadonly<T>` बनाएँ, जो ऑब्जेक्ट की हर प्रॉपर्टी को, और रिकर्सिव रूप से उसके अंदर के ऑब्जेक्ट को भी, readonly बना दे।

इस चुनौती में आप मान सकते हैं कि हमारा काम केवल ऑब्जेक्ट से है। ऐरे, फ़ंक्शन, क्लास आदि पर ध्यान देने की ज़रूरत नहीं है। फिर भी आप ज़्यादा से ज़्यादा मामले सँभालकर ख़ुद को चुनौती दे सकते हैं।

उदाहरण के लिए:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```
