À partir d’un tableau, construisez un type objet dont les clés et les valeurs doivent se trouver dans le tableau fourni.

Par exemple :

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```
