कभी-कभी आप यूनियन में किसी टाइप को उसके गुणों से खोजना चाह सकते हैं।

इस चुनौती में हम यूनियन `Cat | Dog` में साझा फ़ील्ड `type` से खोजकर उससे मेल खाता टाइप पाना चाहते हैं। यानी नीचे दिए उदाहरण में हमें `LookUp<Dog | Cat, 'dog'>` से `Dog` और `LookUp<Dog | Cat, 'cat'>` से `Cat` मिलना चाहिए।

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```
