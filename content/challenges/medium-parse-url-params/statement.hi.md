आपको टाइप स्तर पर एक पार्सर बनाना है, जो URL के पैरामीटर की स्ट्रिंग को यूनियन में बदले।

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
