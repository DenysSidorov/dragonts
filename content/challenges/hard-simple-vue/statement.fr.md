Implémentez une version simplifiée du typage à la Vue.

Avec une fonction nommée `SimpleVue` (semblable à `Vue.extend` ou `defineComponent`), le type de `this` doit être correctement inféré dans computed et methods.

Dans ce défi, nous supposons que SimpleVue prend pour seul argument un objet avec les champs `data`, `computed` et `methods` :

- `data` est une simple fonction qui renvoie un objet exposé dans le contexte `this`, mais elle n’a pas accès aux autres valeurs calculées ni aux méthodes.

- `computed` est un objet de fonctions qui reçoivent le contexte comme `this`, effectuent un calcul et renvoient le résultat. Les résultats doivent être exposés dans le contexte comme de simples valeurs, et non comme des fonctions.

- `methods` est un objet de fonctions qui reçoivent aussi le contexte comme `this`. Les méthodes ont accès aux champs exposés par `data` et `computed` ainsi qu’aux autres `methods`. La différence avec `computed` est que les `methods` sont exposées telles quelles, comme des fonctions.

Le type de la valeur renvoyée par `SimpleVue` peut être arbitraire.

```ts
const instance = SimpleVue({
  data() {
    return {
      firstname: 'Type',
      lastname: 'Challenges',
      amount: 10,
    }
  },
  computed: {
    fullname() {
      return this.firstname + ' ' + this.lastname
    }
  },
  methods: {
    hi() {
      alert(this.fullname.toLowerCase())
    }
  }
})
```
