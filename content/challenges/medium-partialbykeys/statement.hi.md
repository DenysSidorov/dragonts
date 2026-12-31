एक जेनेरिक `PartialByKeys<T, K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें वैकल्पिक बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी वैकल्पिक होनी चाहिए, जैसे सामान्य `Partial<T>` में।

उदाहरण के लिए

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
