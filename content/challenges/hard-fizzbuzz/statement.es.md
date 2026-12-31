El problema FizzBuzz es una prueba clásica en las entrevistas de programación. La tarea es sencilla:

Imprime los enteros de 1 a N, excepto:

- Imprime "Fizz" si el entero es divisible por 3;
- Imprime "Buzz" si el entero es divisible por 5;
- Imprime "FizzBuzz" si el entero es divisible por 3 y por 5.

Por ejemplo, para N = 20 el resultado debe ser: `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz, 16, 17, Fizz, 19, Buzz`

En este reto queremos generarlo como un array de literales de cadena.

Para valores grandes de N, deberás asegurarte de que los tipos se generen de forma eficiente (por ejemplo, aprovechando bien la optimización de la recursión de cola).
