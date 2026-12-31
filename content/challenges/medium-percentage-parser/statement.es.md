Implementa PercentageParser<T extends string>. Compara T con la expresión regular `/^(\+|\-)?(\d*)?(\%)?$/` y obtén tres coincidencias.

La estructura debe ser: [`más o menos`, `número`, `unidad`]. Lo que no se capture será, por defecto, una cadena vacía.

Por ejemplo:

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
