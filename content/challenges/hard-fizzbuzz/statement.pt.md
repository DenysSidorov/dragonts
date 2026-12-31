O problema FizzBuzz é um teste clássico em entrevistas de programação. A tarefa é simples:

Imprima os inteiros de 1 a N, exceto que:

- Imprima "Fizz" se o inteiro for divisível por 3;
- Imprima "Buzz" se o inteiro for divisível por 5;
- Imprima "FizzBuzz" se o inteiro for divisível por 3 e por 5.

Por exemplo, para N = 20, a saída deve ser: `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz, 16, 17, Fizz, 19, Buzz`

No desafio abaixo, queremos gerar isso como um array de literais de string.

Para valores grandes de N, você precisará garantir que os tipos sejam gerados com eficiência (por exemplo, usando corretamente a otimização de recursão de cauda).
