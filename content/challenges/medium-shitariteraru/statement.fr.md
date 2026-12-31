On peut vouloir déterminer si un littéral de chaîne est un type bien défini. Par exemple, pour vérifier si le type indiqué comme identifiant de classe est un type littéral de chaîne fixe.

```typescript
type Action<ID extends string> = { readonly id: ID };
```

Comme il doit être fixe, les types suivants doivent donner false.

* Le type never
* Une union de types littéraux de chaîne
* Les types littéraux de gabarit contenant string, number, bigint ou boolean

Déterminez si le type donné S est un type littéral de chaîne bien défini.
