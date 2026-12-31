Dados dois arrays de parâmetros, calcule uma terceira tupla que represente o tipo dos argumentos necessários para satisfazer as duas tuplas originais.

Sua solução deve tratar corretamente arrays de tamanho fixo e variável, elementos opcionais e elementos variádicos. Por exemplo:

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
