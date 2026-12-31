`MapTypes<T, R>` बनाएँ, जो ऑब्जेक्ट T के टाइप को टाइप R में बताए गए दूसरे टाइप में बदले, जहाँ R की संरचना यह है

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

## उदाहरण:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

ध्यान रखें कि उपयोगकर्ता टाइप का यूनियन भी दे सकता है:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

अगर टाइप हमारे मैप में नहीं है, तो उसे वैसा ही छोड़ दें:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```
