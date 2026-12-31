TypeScript की कुछ अवधारणाओं को टाइप से नहीं बताया जा सकता, लेकिन टाइप की सीमाओं (constraints) से व्यक्त किया जा सकता है। जैसे, आप धनात्मक संख्याओं का टाइप परिभाषित नहीं कर सकते, लेकिन यह जाँच सकते हैं कि कोई संख्या लिटरल टाइप धनात्मक है। ऐसी सीमाएँ लगाने का एक पैटर्न है constrained identity function (CIF)। CIF एक पैरामीटर लेता है, उसका टाइप infer करता है, अतिरिक्त जाँच करता है और पैरामीटर को बिना बदले लौटा देता है।

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

एक CIF `uniqueItems` लिखें, जो लिटरल का टपल ले और पक्का करे कि वे सभी अनोखे हैं। आप बदले जा सकने वाले या readonly, किसी भी टपल का इस्तेमाल कर सकते हैं।

बोनस काम: `not assignable to never` की जगह मददगार त्रुटि संदेश। बोनस काम: केवल दोहराए गए टपल एलिमेंट को त्रुटि माना जाए, पूरे आर्ग्युमेंट को नहीं।
