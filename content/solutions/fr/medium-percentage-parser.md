---
id: 1978
title: Percentage Parser
lang: fr
level: medium
tags: parser
origin: ghaiklor
---

## Défi

Implémentez PercentageParser<T extends string>. Comparez T à l’expression régulière `/^(\+|\-)?(\d*)?(\%)?$/` et obtenez trois correspondances.

La structure doit être : [`plus ou moins`, `nombre`, `unité`]. Ce qui n’est pas capturé vaut par défaut une chaîne vide.

Par exemple :

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## Solution

Analyser du texte est une tâche vraiment intéressante (pour moi en tout cas). On ne peut toutefois pas faire grand-chose ici, puisque nous n’avons qu’un système de types. Ce ne sera pas une solution brillante pour la postérité, mais elle sera tout à fait correcte.

Il faut extraire trois composants de la chaîne : le signe, le nombre et le symbole de pourcentage. Pour simplifier la solution, divisons la tâche en trois types distincts. Le premier extrait le signe de la chaîne, le deuxième renvoie le nombre et le troisième le symbole de pourcentage.

Commençons par le signe. Il faut vérifier si le premier caractère de la chaîne est un plus ou un moins. Pour cela, nous devons inférer le premier caractère :

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

Avec le premier caractère dans le paramètre de type `S`, nous pouvons vérifier si c’est un plus ou un moins. Si oui, nous renvoyons `S`, le signe que nous venons d’inférer. Dans tous les autres cas, nous renvoyons une chaîne vide : il n’y a ni plus ni moins :

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

Nous avons ainsi un type qui renvoie le signe s’il est présent dans la chaîne. Faisons de même pour le symbole de pourcentage.

Vérifions si la chaîne reçue se termine par un symbole de pourcentage :

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

S’il y a un symbole de pourcentage, eh bien... nous le renvoyons, sinon une chaîne vide. C’est aussi simple que cela.

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

Avec deux analyseurs chargés des symboles, nous pouvons penser au nombre lui-même. Il faut inférer la partie de la chaîne située entre eux. Le problème est que ces symboles sont facultatifs.

Pour gérer un caractère facultatif, il faut reprendre la même logique de vérification que précédemment. Pourquoi ? Parce que si nous ne nous débarrassons pas des symboles, ils apparaîtront dans notre nombre, ce que nous ne voulons pas. Il faut les retirer seulement s’ils sont présents.

Mais nous avons de la chance : c’est déjà fait dans nos analyseurs précédents. Il suffit de les combiner et d’inférer le nombre :

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

Voyez-vous ce qui se passe ? Nous analysons d’abord le signe et, s’il est présent, nous obtenons un caractère qui fait partie du type littéral de gabarit. La partie inférée reste donc sans signe. Il en va de même pour le symbole de pourcentage : s’il est présent, il fait partie du type littéral de gabarit et non de la partie inférée.

Il ne reste que le nombre, que nous inférons avec le mot-clé `infer`. Renvoyons-le :

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

Vous avez sans doute déjà compris comment combiner le tout. Comme l’indique l’énoncé, il faut renvoyer un tuple de trois éléments. Faisons-le et remplissons-le avec nos types :

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

Félicitations ! Nous avons un analyseur simple implémenté dans le système de types.

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
