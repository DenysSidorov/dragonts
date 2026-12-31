À partir de deux tableaux de paramètres, calculez un troisième tuple représentant le type des arguments nécessaires pour satisfaire les deux tuples d’origine.

Votre solution doit gérer correctement les tableaux de longueur fixe ou variable, les éléments facultatifs et les éléments variadiques. Par exemple :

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
