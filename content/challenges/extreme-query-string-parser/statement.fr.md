Vous devez implémenter au niveau des types un analyseur qui convertit la chaîne de requête d’une URL en type objet littéral.

Quelques exigences détaillées :

- La valeur d’une clé peut être absente de la chaîne de requête ; la clé est alors analysée comme `true`. Par exemple, `'key'` n’a pas de valeur, le résultat est donc `{ key: true }`.
- Les clés en double doivent être fusionnées en une seule. Si une même clé a des valeurs différentes, elles doivent être réunies dans un type tuple.
- Quand une clé n’a qu’une valeur, celle-ci ne doit pas être enveloppée dans un tuple.
- Si une même valeur apparaît plusieurs fois avec la même clé, elle ne compte qu’une fois. Par exemple, `key=value&key=value` doit être traité comme `key=value`.
