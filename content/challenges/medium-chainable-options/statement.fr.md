Les options chaînables sont courantes en JavaScript. Mais une fois passé à TypeScript, savez-vous les typer correctement ?

Dans ce défi, vous devez typer un objet ou une classe, au choix, qui fournit deux fonctions : `option(key, value)` et `get()`. Avec `option`, on étend le type de la configuration actuelle avec la clé et la valeur données. Le résultat final s’obtient avec `get`.

Par exemple

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

Vous n’avez pas besoin d’écrire de logique js/ts pour résoudre le problème, uniquement des types.

Vous pouvez supposer que `key` n’accepte que `string` et que `value` peut être n’importe quoi ; laissez-la telle quelle. La même `key` ne sera pas passée deux fois.
