यूटिलिटी टाइप [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys) जैसा टाइप `DeepOmit` बनाएँ। टाइप दो आर्ग्युमेंट लेता है।

उदाहरण के लिए:

```ts
type obj = {
  person: {
    name: string;
    age: {
      value: number
    }
  }
}

type test1 = DeepOmit<obj, 'person'>    // {}
type test2 = DeepOmit<obj, 'person.name'> // { person: { age: { value: number } } }
type test3 = DeepOmit<obj, 'name'> // { person: { name: string; age: { value: number } } }
type test4 = DeepOmit<obj, 'person.age.value'> // { person: { name: string; age: {} } }
```
