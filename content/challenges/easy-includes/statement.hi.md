JavaScript के `Array.includes` फ़ंक्शन को टाइप सिस्टम में बनाएँ। टाइप दो आर्ग्युमेंट लेता है। परिणाम बूलियन `true` या `false` होना चाहिए।

उदाहरण के लिए:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```
