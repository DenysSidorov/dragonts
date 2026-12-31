Você precisa implementar no nível dos tipos um parser que converta a query string de uma URL em um tipo de objeto literal.

Alguns requisitos detalhados:

- O valor de uma chave na query string pode faltar, mas a chave ainda é interpretada como `true`. Por exemplo, `'key'` não tem valor, então o resultado é `{ key: true }`.
- Chaves duplicadas devem ser unidas em uma só. Se houver valores diferentes para a mesma chave, eles devem ser reunidos em um tipo de tupla.
- Quando uma chave tem só um valor, esse valor não pode ser embrulhado em uma tupla.
- Se o mesmo valor aparecer mais de uma vez com a mesma chave, ele conta só uma vez. Por exemplo, `key=value&key=value` deve ser tratado apenas como `key=value`.
