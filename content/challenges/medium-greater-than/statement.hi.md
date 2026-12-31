इस चुनौती में आपको `T > U` जैसा टाइप `GreaterThan<T, U>` बनाना है

ऋणात्मक संख्याओं पर विचार करने की ज़रूरत नहीं है।

उदाहरण के लिए

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

शुभकामनाएँ!
