`BinaryToDecimal<S>` बनाएँ, जो 0 और 1 से बना सटीक स्ट्रिंग टाइप `S` ले और वह सटीक संख्या टाइप लौटाए जो `S` को बाइनरी मानने पर मिलता है। आप मान सकते हैं कि `S` की लंबाई 8 या उससे कम है और `S` खाली नहीं है।

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
