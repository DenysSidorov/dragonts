---
id: 2793
title: Mutable
lang: fr
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Défi

Implémentez le générique ```Mutable<T>```, qui rend modifiables (non readonly) toutes les propriétés de ```T```.

Par exemple

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## Solution

Encore un défi qui ne devrait pas être en catégorie moyenne, à mon humble avis. Je l’ai résolu sans problème. Mais bon, nous les résolvons tous, alors peu importe.

Nous savons qu’il existe un type dont les propriétés portent des modificateurs de lecture seule. Ce sont ceux que nous avons utilisés pour résoudre le [défi Readonly](./easy-readonly.md). Mais cette fois, on nous demande de les retirer du type.

Commençons par le plus simple : copier le type tel quel avec des types mappés :

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

C’est maintenant une copie de `T` avec les modificateurs de lecture seule. Comment s’en débarrasser ? Souvenez-vous que, pour les ajouter dans les défis précédents, nous utilisions simplement le mot-clé `readonly` dans le type mappé :

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

Implicitement, TypeScript ajoute un `+` au mot-clé `readonly`, ce qui signifie que nous voulons ajouter le modificateur à la propriété. Ici, nous voulons l’enlever, nous pouvons donc utiliser `-` :

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

Nous avons ainsi implémenté un type qui retire le modificateur de lecture seule des propriétés.

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
