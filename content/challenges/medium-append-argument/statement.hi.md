दिए गए फ़ंक्शन टाइप `Fn` और किसी भी टाइप `A` के लिए (यहाँ “किसी भी” का मतलब है कि हम टाइप को सीमित नहीं कर रहे, any टाइप की बात नहीं है 😉) एक जेनेरिक टाइप बनाएँ, जो पहला आर्ग्युमेंट `Fn` और दूसरा `A` ले, और ऐसा फ़ंक्शन टाइप `G` दे जो `Fn` जैसा ही हो, बस अंत में आर्ग्युमेंट `A` जुड़ा हो।

उदाहरण के लिए,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> यह प्रश्न [@maciejsikora](https://github.com/maciejsikora) के [मूल लेख](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) से लिया गया है
