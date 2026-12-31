---
id: 110
title: Capitalize
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `Capitalize<T>`, qui met en majuscule la première lettre d’une chaîne et laisse le reste tel quel.

Par exemple

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## Solution

Au début, je n’ai pas compris le défi. Nous ne pouvons pas implémenter une solution générique pour mettre en majuscule les caractères d’un type littéral de chaîne. Avec le type intégré `Capitalize`, c’est assez direct :

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

Je pense que ce n’était pas l’intention. Pas de type intégré `Capitalize`, pas de solution générique : comment obtenir des majuscules ? Avec un dictionnaire, bien sûr !

Pour simplifier la solution, j’ai fait un dictionnaire uniquement pour les caractères nécessaires, c’est-à-dire `f` :

```ts
interface CapitalizedChars {
  f: "F";
}
```

Nous avons le dictionnaire ; inférons maintenant le premier caractère du type. Nous utilisons la construction classique avec un type conditionnel et l’inférence :

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

Le paramètre de type `C` contient maintenant le premier caractère. Il faut vérifier s’il est présent dans notre dictionnaire. Si oui, nous renvoyons la majuscule du dictionnaire ; sinon, nous renvoyons le premier caractère inchangé :

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
