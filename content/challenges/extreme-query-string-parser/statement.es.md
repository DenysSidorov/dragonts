Debes implementar a nivel de tipos un parser que convierta la query string de una URL en un tipo objeto literal.

Algunos requisitos detallados:

- El valor de una clave de la query string puede faltar, pero la clave se interpreta igualmente como `true`. Por ejemplo, `'key'` no tiene valor, así que el resultado es `{ key: true }`.
- Las claves duplicadas deben fusionarse en una. Si hay valores distintos para la misma clave, deben combinarse en un tipo tupla.
- Cuando una clave tiene un solo valor, ese valor no se puede envolver en una tupla.
- Si un mismo valor aparece más de una vez con la misma clave, debe contarse una sola vez. Por ejemplo, `key=value&key=value` debe tratarse solo como `key=value`.
