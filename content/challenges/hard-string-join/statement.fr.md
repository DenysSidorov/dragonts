Créez un utilitaire de jointure de chaînes, sûr du point de vue des types, utilisable ainsi :

```ts
const hyphenJoiner = join('-')
const result = hyphenJoiner('a', 'b', 'c'); // = 'a-b-c'
```

Ou bien :

```ts
join('#')('a', 'b', 'c') // = 'a#b#c'
```

Quand on passe un délimiteur vide (c’est-à-dire '') à join, les chaînes doivent être concaténées telles quelles, soit :

```ts
join('')('a', 'b', 'c') // = 'abc'
```

Quand un seul élément est passé, on doit récupérer l’élément d’origine (sans délimiteur ajouté) :

```ts
join('-')('a') // = 'a'
```
