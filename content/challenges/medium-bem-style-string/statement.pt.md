A metodologia Bloco, Elemento, Modificador (BEM) é uma convenção popular para nomear classes no CSS.

Por exemplo, o componente bloco é representado como `btn`, um elemento que depende do bloco, como `btn__price`, e um modificador que muda o estilo do bloco, como `btn--big` ou `btn__price--warning`.

Implemente `BEM<B, E, M>`, que gera uma união de strings a partir desses três parâmetros, em que `B` é um literal de string e `E` e `M` são arrays de strings (podem estar vazios).
