टाइप `UnionToTuple` बनाएँ, जो यूनियन को टपल में बदले।

जैसा कि हम जानते हैं, यूनियन में कोई क्रम नहीं होता, लेकिन टपल में होता है। इसलिए यूनियन बनते या बदलते समय हमें यह नहीं मानना चाहिए कि उसके सदस्यों का कोई क्रम बना रहेगा।

इसलिए इस चुनौती में **परिणाम टपल में एलिमेंट का कोई भी क्रम मान्य है**।

आपका टाइप नीचे दिए दो टाइप में से किसी एक में हल होना चाहिए, लेकिन उनके यूनियन में ***नहीं***!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

या

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

यह सभी मान्य टपल का यूनियन नहीं होना चाहिए...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

यूनियन सिमट भी सकता है, यानी कुछ टाइप दूसरों को सोख सकते हैं (या उनमें समा सकते हैं), और इसे रोकने का कोई तरीका नहीं है। ये उदाहरण देखें:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
