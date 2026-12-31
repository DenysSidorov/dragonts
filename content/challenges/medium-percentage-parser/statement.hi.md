PercentageParser<T extends string> बनाएँ। T को रेगुलर एक्सप्रेशन `/^(\+|\-)?(\d*)?(\%)?$/` से मिलाएँ और तीन मिलान पाएँ।

संरचना यह होनी चाहिए: [`प्लस या माइनस`, `संख्या`, `इकाई`]। जो न मिले, उसका डिफ़ॉल्ट खाली स्ट्रिंग है।

उदाहरण के लिए:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```
