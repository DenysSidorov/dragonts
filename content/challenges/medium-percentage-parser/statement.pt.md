Implemente PercentageParser<T extends string>. Compare T com a expressão regular `/^(\+|\-)?(\d*)?(\%)?$/` e obtenha três correspondências.

A estrutura deve ser: [`mais ou menos`, `número`, `unidade`]. O que não for capturado será, por padrão, uma string vazia.

Por exemplo:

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
