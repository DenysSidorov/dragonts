[करिंग](https://en.wikipedia.org/wiki/Currying) वह तकनीक है जिसमें कई आर्ग्युमेंट लेने वाले फ़ंक्शन को एक-एक आर्ग्युमेंट लेने वाले फ़ंक्शन की श्रृंखला में बदला जाता है।

लेकिन रोज़मर्रा के काम में डायनामिक आर्ग्युमेंट की करिंग भी आम है, जैसे `Function.bind(this, [...params])` API।

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

इसलिए `Currying 1` के आधार पर हमें डायनामिक आर्ग्युमेंट वाला संस्करण चाहिए:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

इस चुनौती में `DynamicParamsCurrying` शून्य या अधिक आर्ग्युमेंट वाला फ़ंक्शन ले सकता है, और आपको उसे सही टाइप देना है। लौटाया गया फ़ंक्शन कम से कम एक आर्ग्युमेंट ले सकता है। जब सभी आर्ग्युमेंट मिल जाएँ, तो उसे मूल फ़ंक्शन का रिटर्न टाइप सही-सही देना चाहिए।
