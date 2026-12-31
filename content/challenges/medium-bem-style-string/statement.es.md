La metodología Bloque, Elemento, Modificador (BEM) es una convención popular para nombrar clases en CSS.

Por ejemplo, el componente bloque se representa como `btn`, un elemento que depende del bloque como `btn__price` y un modificador que cambia el estilo del bloque como `btn--big` o `btn__price--warning`.

Implementa `BEM<B, E, M>`, que genera una unión de cadenas a partir de estos tres parámetros, donde `B` es un literal de cadena y `E` y `M` son arrays de cadenas (pueden estar vacíos).
