Il est parfois utile de détecter si une valeur est de type `any`. C’est particulièrement pratique avec des modules TypeScript tiers, dont l’API peut exporter des valeurs `any`. Il est également bon de repérer les `any` quand on désactive les vérifications implicitAny.

Écrivons donc un type utilitaire `IsAny<T>` qui prend un type `T`. Si `T` est `any`, renvoyez `true` ; sinon, renvoyez `false`.
