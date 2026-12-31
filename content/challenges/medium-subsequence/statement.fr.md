À partir d’un tableau d’éléments uniques, renvoyez toutes les sous-suites possibles.

Une sous-suite est une suite que l’on peut obtenir à partir d’un tableau en supprimant certains éléments, ou aucun, sans changer l’ordre des éléments restants.

Par exemple :

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```
