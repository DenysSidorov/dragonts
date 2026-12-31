Bonjour, le monde !

Dans Type Challenges, nous utilisons le système de types lui-même pour faire les vérifications.

Pour ce défi, vous devez modifier le code suivant afin que les tests passent (sans erreur de types).

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

Cliquez sur le bouton `Take the Challenge` pour commencer à coder ! Amusez-vous bien !
