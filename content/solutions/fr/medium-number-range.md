---
id: 8640
title: Number Range
lang: fr
level: medium
tags: union number
origin: ghaiklor
---

## Défi

On veut parfois limiter une plage de nombres... Par exemple.

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## Solution

J’adore les défis liés à l’arithmétique et je les déteste en même temps. Ils sont difficiles et reposent sur des contournements. Je les aime pour leur difficulté et les déteste pour leurs contournements.

Bref, commençons par les nombres. Il nous faut une union de nombres bien précis. Pour l’obtenir, nous pouvons utiliser les types de recherche. Par exemple, avec un tuple contenant la plage 0-5 et un type de recherche sur le type `number`, nous obtenons l’union :

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

Autrement dit, nous pouvons résoudre le défi si nous avons un tuple contenant les nombres voulus. Comment en créer un ?

Commençons par créer un tuple d’une longueur précise. Appelons `Tuple` le type qui le crée. Il aura un seul paramètre de type, `L`, qui indique la longueur du tuple :

```typescript
type Tuple<L extends number> = any;
```

Par exemple, nous voulons créer un tuple de longueur 2. Notre paramètre de type `L` vaut donc 2. À quoi faut-il le comparer ?

Avec un tuple, nous pouvons utiliser les types de recherche pour obtenir la propriété `length`, qui donne sa longueur sous forme de nombre. Si la longueur du tuple est égale au paramètre de type `L`, nous l’avons :

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

Ajoutons à la définition un paramètre de type `A` (accumulateur), vide par défaut, pour corriger l’erreur de compilation indiquant que `A` n’est pas défini :

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

Avec un accumulateur de longueur 0 et une longueur voulue de 2, la condition n’est pas remplie. Dans ce cas, nous nous rappelons récursivement en ajoutant un élément à l’accumulateur, jusqu’à ce que sa longueur corresponde :

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

Une fois l’accumulateur à la bonne longueur, la condition est remplie et nous pouvons le renvoyer :

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

L’utilisation du type est assez simple. Par exemple, en passant 5 comme longueur du tuple, nous obtenons 5 never :

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

Nous avons un type qui crée un tuple de la longueur voulue, rempli du type `never`. Revenons au défi.

Il y a deux paramètres, bas (L) et haut (H), qui indiquent le minimum et le maximum de la plage :

```typescript
type NumberRange<L, H> = any;
```

Créer un tuple de longueur `L`, rempli de `never`, donne la plage 0-L, placée par défaut dans un autre accumulateur `A` :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

Arrivés à la position `L`, il faut remplir le tuple avec les vrais nombres, que nous utiliserons ensuite dans l’union. Comme les valeurs du tuple correspondent à leurs index, nous pouvons simplement utiliser la propriété `length` comme valeur :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

Nous avons donc des `never` jusqu’à `L`, puis les vrais nombres à partir de `L`. Il faut répéter cela récursivement jusqu’à la position `H`. Nous vérifions donc si la longueur de l’accumulateur est égale à `H` et, sinon, récursion :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

À ce stade, nous avons un tuple de types `never` jusqu’à la position `L` et de vrais nombres jusqu’à la position `H`. Il ne reste plus qu’à renvoyer l’accumulateur construit quand sa longueur est égale à `H` :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

Cependant, l’accumulateur ne contient pas le dernier élément. Ajoutons donc aussi la valeur de `length` au tuple :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Nous avons le tuple qu’il nous faut. Il contient le type `never` de `0` à `L` et les nombres de `L` à `H`. Le type `never` est ignoré dans une union, il ne nous gêne donc pas. Il ne reste plus qu’à utiliser le type de recherche avec le type `number` pour obtenir l’union :

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

La solution complète, y compris le type `Tuple` :

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Je sais, c’est difficile à saisir d’un coup. Prenez votre temps, relisez plusieurs fois, suivez le code, et vous comprendrez vite.

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
