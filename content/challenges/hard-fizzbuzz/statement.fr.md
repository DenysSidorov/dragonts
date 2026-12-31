Le problème FizzBuzz est un test classique des entretiens de programmation. La tâche est simple :

Affichez les entiers de 1 à N, sauf que :

- Affichez "Fizz" si l’entier est divisible par 3 ;
- Affichez "Buzz" si l’entier est divisible par 5 ;
- Affichez "FizzBuzz" si l’entier est divisible à la fois par 3 et par 5.

Par exemple, pour N = 20, le résultat doit être : `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz, 16, 17, Fizz, 19, Buzz`

Dans le défi ci-dessous, nous voulons le générer sous forme de tableau de littéraux de chaîne.

Pour de grandes valeurs de N, vous devrez veiller à ce que les types soient générés efficacement (par exemple en utilisant correctement l’optimisation de la récursion terminale).
