JavaScript में चेन किए जा सकने वाले विकल्प आम हैं। लेकिन TypeScript पर आने के बाद, क्या आप उन्हें सही टाइप दे सकते हैं?

इस चुनौती में आपको एक ऑब्जेक्ट या क्लास, जो भी आप चाहें, को टाइप देना है, जो दो फ़ंक्शन दे: `option(key, value)` और `get()`। `option` में आप दी गई कुंजी और मान से मौजूदा config टाइप को बढ़ा सकते हैं। अंतिम परिणाम `get` से मिलना चाहिए।

उदाहरण के लिए

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

इस समस्या के लिए js/ts का कोई लॉजिक लिखने की ज़रूरत नहीं है, केवल टाइप के स्तर पर काम करना है।

आप मान सकते हैं कि `key` केवल `string` लेता है और `value` कुछ भी हो सकता है, उसे वैसा ही छोड़ दें। एक ही `key` दो बार नहीं दी जाएगी।
