La méthodologie Bloc, Élément, Modificateur (BEM) est une convention de nommage populaire pour les classes CSS.

Par exemple, le composant bloc s’écrit `btn`, un élément qui dépend du bloc s’écrit `btn__price`, et un modificateur qui change le style du bloc s’écrit `btn--big` ou `btn__price--warning`.

Implémentez `BEM<B, E, M>`, qui génère une union de chaînes à partir de ces trois paramètres, où `B` est un littéral de chaîne et `E` et `M` sont des tableaux de chaînes (éventuellement vides).
