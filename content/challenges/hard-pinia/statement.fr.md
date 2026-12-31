Créez une fonction au niveau des types semblable à la bibliothèque [Pinia](https://github.com/posva/pinia). Il n’est pas nécessaire d’implémenter réellement la fonction, seulement d’ajouter les types.

### Vue d’ensemble

Cette fonction reçoit un seul paramètre, de type objet. L’objet contient 4 propriétés :

- `id` : une simple chaîne (obligatoire)
- `state` : une fonction qui renvoie un objet servant d’état au store (obligatoire)
- `getters` : un objet dont les méthodes ressemblent aux valeurs calculées de Vue ou aux getters de Vuex, détails ci-dessous (facultatif)
- `actions` : un objet dont les méthodes peuvent avoir des effets de bord et modifier l’état, détails ci-dessous (facultatif)

### Getters

Quand vous définissez un store ainsi :

```typescript
const store = defineStore({
  // ...other required fields
  getters: {
    getSomething() {
      return 'xxx'
    }
  }
})
```

Vous devez l’utiliser ainsi :

```typescript
store.getSomething
```

au lieu de :

```typescript
store.getSomething()  // error
```

De plus, les getters peuvent accéder à l’état et aux autres getters via `this`, mais l’état est en lecture seule.

### Actions

Quand vous définissez un store ainsi :

```typescript
const store = defineStore({
  // ...other required fields
  actions: {
    doSideEffect() {
      this.xxx = 'xxx'
      return 'ok'
    }
  }
})
```

Pour les utiliser, il suffit de les appeler :

```typescript
const returnValue = store.doSideEffect()
```

Les actions peuvent renvoyer n’importe quelle valeur ou rien, et recevoir un nombre quelconque de paramètres de types différents. Les types des paramètres et le type de retour ne doivent pas être perdus : la vérification des types doit fonctionner à l’endroit de l’appel.

L’état est accessible et modifiable via `this`. Les getters sont accessibles via `this`, mais en lecture seule.
