On peut vouloir rechercher un type dans une union d’après ses attributs.

Dans ce défi, nous voulons obtenir le type correspondant en cherchant d’après le champ commun `type` dans l’union `Cat | Dog`. Autrement dit, dans l’exemple suivant, nous attendons `Dog` pour `LookUp<Dog | Cat, 'dog'>` et `Cat` pour `LookUp<Dog | Cat, 'cat'>`.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```
