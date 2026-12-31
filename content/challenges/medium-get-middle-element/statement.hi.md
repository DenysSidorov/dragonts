`GetMiddleElement` बनाकर ऐरे का बीच वाला एलिमेंट निकालें, जिसे ऐरे के रूप में दिखाया जाए

> अगर ऐरे की लंबाई विषम है, तो बीच का एलिमेंट लौटाएँ
> अगर ऐरे की लंबाई सम है, तो बीच के दो एलिमेंट लौटाएँ

उदाहरण के लिए

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
