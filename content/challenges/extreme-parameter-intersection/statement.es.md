Dados dos arrays de parámetros, calcula una tercera tupla que represente el tipo de los argumentos necesarios para satisfacer las dos tuplas originales.

Tu solución debe tratar correctamente los arrays de longitud fija y variable, los elementos opcionales y los variádicos. Por ejemplo:

```ts
type Result = IntersectParameters<
	[{ a: 0 }, { b: 1 }?, { c: 2 }?, ...{ d: 3 }[]],
	[{ e: 4 }?, { f: 5 }?, ...{ g: 6 }[]]
>

type Expected = [
	{
		a: 0
		e: 4
	},
	{
		b: 1
		f: 5
	}?,
	{
		c: 2
		g: 6
	}?,
	...{
		d: 3
		g: 6
	}[]
]
```
