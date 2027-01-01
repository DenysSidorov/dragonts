<div align="center">

<a href="https://dragonts.vercel.app"><img src="https://dragonts.vercel.app/og/home.png" alt="DragonTS: climb the TypeScript type system" width="720"></a>

# DragonTS

**Learn the TypeScript type system by solving puzzles in your browser.**<br>
Free, nothing to install, no account needed.

### [▶ Start the first challenge](https://dragonts.vercel.app/en/challenges/warm-hello-world)

[English](https://dragonts.vercel.app/en) · [Español](https://dragonts.vercel.app/es) · [Français](https://dragonts.vercel.app/fr) · [Português](https://dragonts.vercel.app/pt) · [हिन्दी](https://dragonts.vercel.app/hi) · [বাংলা](https://dragonts.vercel.app/bn) · [العربية](https://dragonts.vercel.app/ar) · [اردو](https://dragonts.vercel.app/ur) · [Українська](https://dragonts.vercel.app/uk) · [Русский](https://dragonts.vercel.app/ru) · [中文](https://dragonts.vercel.app/zh) · [日本語](https://dragonts.vercel.app/ja) · [한국어](https://dragonts.vercel.app/ko)

⭐ **Like the idea? [Give DragonTS a star](https://github.com/DenysSidorov/dragonts)** so that other developers can find it.

</div>

## What is a type challenge?

A small puzzle that you solve with types alone. For example, [build `Pick` yourself](https://dragonts.vercel.app/en/challenges/easy-pick):

```ts
// You get a template and tests…
type MyPick<T, K> = any

// …and replace `any` until every test passes.
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
```

After a few of these, `keyof`, `infer`, mapped and conditional types stop looking like magic, both in library code and in your own.

## How it works

1. **Solve.** Write your answer in the browser. The real TypeScript compiler checks it against the tests.
2. **Get unstuck.** Open a hint, then a second one, then the full explanation.
3. **See why.** Watch step by step how the compiler works out your type, and compare your solution with others.
4. **Climb.** 75+ challenges lead from warm-up to hard. Each one makes your dragon longer, and there are ranks, rewards and a challenge of the day.

Your progress stays in your browser. Sign in with GitHub or Google if you want it on all your devices.

<div align="center">

<a href="https://github.com/DenysSidorov/dragonts"><img src=".github/star.svg" alt="Every star keeps the dragon flying. Give DragonTS a star." width="720"></a>

**Free and made in spare time.** Your star helps others find it.<br>
One click: the ⭐ **Star** button at the top of this page.

</div>

## Be the first to solve one

Many more challenges have no solution on the site yet. [Pick one](https://dragonts.vercel.app/en#frontier), solve it, and the site helps you send your answer as a pull request. After review your name appears on the [wall of authors](https://dragonts.vercel.app/en/authors).

Corrections to explanations and translations are just as welcome. [CONTRIBUTING.md](CONTRIBUTING.md) shows how to do that and how to run the site on your computer. Found a mistake? [Open an issue](https://github.com/DenysSidorov/dragonts/issues).

## License

Code is [MIT](LICENSE), explanations are CC BY 4.0. The challenges and many explanations come from open-source projects: see [sources and licenses](ATTRIBUTION.md).
