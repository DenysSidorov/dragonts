PercentageParser<T extends string> بنائیں۔ T کو ریگولر ایکسپریشن `/^(\+|\-)?(\d*)?(\%)?$/` سے ملائیں اور تین میچ حاصل کریں۔

ساخت یہ ہونی چاہیے: [`جمع یا منفی`, `عدد`, `اکائی`]۔ اگر کچھ نہ ملے تو ڈیفالٹ خالی سٹرنگ ہے۔

مثال کے طور پر:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```
