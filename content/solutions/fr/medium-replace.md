---
id: 116
title: Replace
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `Replace<S, From, To>`, qui remplace une fois la chaîne `From` par `To` dans la chaîne donnée `S`

Par exemple

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## Solution

Nous avons une chaîne d’entrée `S` dans laquelle il faut trouver `From` et le remplacer par `To`. Il faut donc diviser la chaîne en trois parties et inférer chacune d’elles.

Commençons par là. Nous inférons la partie gauche de la chaîne jusqu’à `From`, le `From` lui-même, et tout ce qui le suit comme partie droite :

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

Si l’inférence réussit, `From` est trouvé et nous avons les parties de la chaîne qui l’entourent. Nous pouvons donc renvoyer un nouveau type littéral de gabarit construit à partir de ces parties, avec la correspondance remplacée :

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

La solution fonctionne sans problème, sauf quand `From` est une chaîne vide. TypeScript n’infère alors pas les parties. Corrigeons cela en ajoutant le cas limite de la chaîne vide :

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
