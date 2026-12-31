La célèbre méthode `split()` découpe une chaîne en tableau de sous-chaînes en cherchant un séparateur, puis renvoie le nouveau tableau. Le but de ce défi est de découper une chaîne à l’aide d’un séparateur, mais dans le système de types !

Par exemple :

```ts
type result = Split<'Hi! How are you?', ' '>  // should be ['Hi!', 'How', 'are', 'you?']
```
