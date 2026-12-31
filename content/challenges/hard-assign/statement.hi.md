आपके पास एक लक्ष्य (target) ऑब्जेक्ट और स्रोत (source) ऑब्जेक्ट का एक ऐरे है। आपको स्रोत से लक्ष्य में प्रॉपर्टी कॉपी करनी हैं। अगर दोनों में एक ही प्रॉपर्टी हो, तो हमेशा स्रोत की प्रॉपर्टी रखें और लक्ष्य की छोड़ दें। (`Object.assign` API से प्रेरित)

### उदाहरण

```ts
type Target = {
  a: 'a'
}

type Origin1 = {
  b: 'b'
}

// type Result = Assign<Target, [Origin1]>
type Result = {
  a: 'a'
  b: 'b'
}
```

```ts
type Target = {
  a: 'a'
  d: { 
    hi: 'hi'
  }
}

type Origin1 = {
  a: 'a1',
  b: 'b'
}


type Origin2 = {
  b: 'b2',
  c: 'c'
}

type Answer = {
   a: 'a1',
   b: 'b2',
   c: 'c'
   d: { 
      hi: 'hi'
  }
}
```
