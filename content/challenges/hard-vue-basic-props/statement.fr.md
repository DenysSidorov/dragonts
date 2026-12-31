**Ce défi fait suite à [6 - Simple Vue](//tsch.js.org/6). Terminez d’abord celui-ci et partez de son code pour commencer ce défi**.

En plus de Simple Vue, nous avons maintenant un nouveau champ `props` dans les options. C’est une version simplifiée de l’option `props` de Vue. Voici quelques règles.

`props` est un objet dont chaque champ est la clé d’une vraie prop injectée dans `this`. Les props injectées seront accessibles dans tous les contextes, y compris `data`, `computed` et `methods`.

Une prop est définie soit par un constructeur, soit par un objet avec un champ `type` contenant un ou plusieurs constructeurs.

Par exemple

```js
props: {
  foo: Boolean
}
// or
props: {
  foo: { type: Boolean }
}
```

doit être inféré en `type Props = { foo: boolean }`.

Quand plusieurs constructeurs sont passés, le type doit être inféré comme une union.

```ts
props: {
  foo: { type: [Boolean, Number, String] }
}
// -->
type Props = { foo: boolean | number | string }
```

Quand un objet vide est passé, la clé doit être inférée en `any`.

Pour des cas plus précis, consultez la section des tests.

> `required`, `default` et les props de type tableau de Vue ne sont pas pris en compte dans ce défi.
