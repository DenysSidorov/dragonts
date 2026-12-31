एक जेनेरिक `First<T>` बनाएँ जो ऐरे `T` लेता है और उसके पहले एलिमेंट का टाइप लौटाता है।

उदाहरण के लिए:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```
