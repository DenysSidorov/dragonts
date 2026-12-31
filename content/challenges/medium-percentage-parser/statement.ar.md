نفّذ PercentageParser<T extends string>. وفق التعبير النمطي `/^(\+|\-)?(\d*)?(\%)?$/` طابق T واحصل على ثلاث مطابقات.

يجب أن تكون البنية: [`زائد أو ناقص`, `العدد`, `الوحدة`]. إذا لم تُلتقط قيمة فالافتراضي سلسلة فارغة.

على سبيل المثال:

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
