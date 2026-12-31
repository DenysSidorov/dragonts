PercentageParser<T extends string> を実装してください。正規表現 `/^(\+|\-)?(\d*)?(\%)?$/` に従って T をマッチさせ、3 つのマッチを取得します。

構造は [`プラスまたはマイナス`, `数値`, `単位`] です。取得できなかった場合は、空文字列がデフォルトになります。

例:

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
