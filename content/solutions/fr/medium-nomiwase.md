---
id: 4260
title: AllCombinations
lang: fr
level: medium
tags: union
origin: ghaiklor
---

## Défi

Implémentez le type ```AllCombinations<S>```, qui renvoie toutes les combinaisons de chaînes utilisant chaque caractère de ```S``` une fois au plus.

Par exemple :

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## Solution

Il m’a fallu du temps et quelques indices pour résoudre celui-ci. Il se révèle assez difficile par endroits. Je vais essayer de l’expliquer le plus progressivement possible, sans garantir que tout sera bien expliqué, désolé. N’hésitez pas à en discuter dans les commentaires et à proposer vos explications et solutions. Merci !

Il faut construire des combinaisons de lettres. La première idée est d’utiliser une union de caractères, afin de les énumérer dans des types mappés. Pour obtenir une union de caractères à partir de la chaîne, regardons une autre solution présente ici : [StringToUnion](./medium-string-to-union.md). Je n’entrerai pas dans les détails. Si quelque chose n’est pas clair, consultez la solution de [StringToUnion](./medium-string-to-union.md).

Voici donc le type qui donne une union de caractères à partir de la chaîne :

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

En deux mots, nous séparons la chaîne en premier caractère et reste. Le premier caractère devient un membre de l’union, et le reste repasse récursivement dans le même type. Nous obtenons ainsi une union de caractères, exactement ce qu’il nous faut.

Avec une union de caractères, il sera plus facile de les énumérer. Commençons par le type vide à implémenter :

```typescript
type AllCombinations<S> = any;
```

Ici, le paramètre de type `S` contient la chaîne à traiter. Ajoutons un autre paramètre de type pour l’union de caractères et appelons-le `U` :

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

Ainsi, quand notre type est appelé avec la chaîne dans `S`, le paramètre de type `U` contient l’union des caractères de `S`. Voyons cela en action :

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

Pour créer une combinaison, il faut prendre un caractère de l’union et lui ajouter les autres combinaisons, jusqu’à ce qu’il n’y ait plus de caractères. Commençons donc par un type conditionnel qui vérifie si l’union est vide. Rappelez-vous que le type `StringToUnion` renvoie `never` quand il n’y a pas de caractères. La vérification porte donc en réalité sur le type `never` :

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

Si l’union est vide, il n’y a plus de caractères et nous pouvons renvoyer une chaîne vide :

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

Sinon, il faut prendre un caractère de l’union et les autres. On y parvient simplement avec des types mappés distributifs. Mais pour ne pas vous submerger, ajoutons pour l’instant un type mappé qui renvoie simplement le caractère :

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Avec ce type, nous avons un type objet dont les clés et les valeurs sont les caractères de la chaîne. Par exemple :

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

Le compilateur se plaint : « Type 'U' is not assignable to type 'string | number | symbol' ». Une contrainte générique sur le paramètre de type `U` corrige cela :

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Avec une propriété pour chaque caractère, nous pouvons commencer à remplacer les caractères isolés par des combinaisons. Au lieu de `C` comme valeur, il nous faut une chaîne qui commence par `C`, suivie des autres combinaisons :

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

Cependant, en appelant récursivement le type `AllCombinations`, j’ai mis deux types `never` comme paramètres. Réfléchissons à ce qu’il faut y mettre.

Le premier paramètre de type, `S`, sert de chaîne d’entrée : à cette étape, il ne nous intéresse plus, puisque nous avons l’union de ses caractères. Le second contient les caractères à traiter. L’un d’eux étant déjà placé (`C`), il faut passer les autres sans lui. Nous excluons donc `C` de l’union :

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Comme `U` est une union, il faut s’assurer que le type conditionnel ne s’y distribue pas lors de la comparaison avec le type `never`. Pour cela, nous les entourons de crochets. Sinon, la vérification de `never` ne fonctionnerait pas. Une autre solution en parle plus en détail : [IsNever](./medium-isnever.md).

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

À ce stade, nous avons les combinaisons de caractères sous forme d’objet. Pour les reconvertir en union, nous pouvons utiliser le type d’accès indexé sur le type objet et obtenir tout ce qui se trouve sous les clés de `U` :

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

Nous n’obtenons donc plus l’objet sous forme de clés et de valeurs, mais l’union de toutes ses valeurs, qui sont nos combinaisons.

La dernière pièce du puzzle est la chaîne vide à ajouter à notre union :

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

La solution complète, avec les deux types :

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
