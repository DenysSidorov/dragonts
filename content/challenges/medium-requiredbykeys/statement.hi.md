एक जेनेरिक `RequiredByKeys<T,  K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें अनिवार्य बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी अनिवार्य होनी चाहिए, जैसे सामान्य `Required<T>` में।

उदाहरण के लिए

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
