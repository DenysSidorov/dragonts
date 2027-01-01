import type { Locale } from '@/lib/locales'
import { renderMarkdown } from '@/lib/markdown'
import type { Messages } from '@/lib/messages'

const STEPS = ["MyPick<Todo, 'title'>", "{ [P in 'title']: Todo[P] }", "{ title: Todo['title'] }", '{ title: string }']

/** Shows one type being worked out line by line while the page scrolls. */
export async function TypeSteps({ lang, t }: { lang: Locale; t: Messages['steps'] }) {
  const lines = await Promise.all(STEPS.map(step => renderMarkdown(`\`\`\`ts\ntype Preview = ${step}\n\`\`\``, lang)))
  return (
    <section className="wrap grid grid-cols-1 items-center gap-10 pt-4 pb-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:pb-16">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">{t.title}</h2>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">{t.text}</p>
      </div>
      <ol className="steps">
        {lines.map((html, i) => (
          <li key={STEPS[i]} className="step">
            <p className="text-sm text-muted-foreground">{t.captions[i]}</p>
            <div className="step-code" dangerouslySetInnerHTML={{ __html: html }} />
          </li>
        ))}
      </ol>
    </section>
  )
}
