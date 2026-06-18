import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function TypographyDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Size scale">
        <DemoBlock col raised>
          {([
            ['text-xs',   '0.75rem — text-xs'],
            ['text-sm',   '0.875rem — text-sm'],
            ['text-base', '1rem — text-base'],
            ['text-md',   '1.0625rem — text-md'],
            ['text-lg',   '1.125rem — text-lg'],
            ['text-xl',   '1.25rem — text-xl'],
            ['text-2xl',  '1.5rem — text-2xl'],
            ['text-3xl',  '2rem — text-3xl'],
          ] as [string, string][]).map(([cls, label]) => (
            <p class={cls} style={{ margin: 0 }}>{label}</p>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Font weight">
        <DemoBlock col raised>
          <p class="font-normal text-xl" style={{ margin: 0 }}>Normal (400) — font-normal</p>
          <p class="font-medium text-xl" style={{ margin: 0 }}>Medium (500) — font-medium</p>
          <p class="font-semi text-xl" style={{ margin: 0 }}>Semi-bold (600) — font-semi</p>
          <p class="font-bold text-xl" style={{ margin: 0 }}>Bold (700) — font-bold</p>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Font family">
        <DemoBlock col raised>
          <p class="font-sans text-lg" style={{ margin: 0 }}>Sans — Inter, Open Sans: The quick brown fox jumps over the lazy dog.</p>
          <p class="font-mono text-lg" style={{ margin: 0 }}>Mono — KodeMono: const greet = () =&gt; "Hello, world!"</p>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Text colour">
        <DemoBlock col raised>
          {([
            ['text-primary',   'text-primary'],
            ['text-secondary', 'text-secondary'],
            ['text-tertiary',  'text-tertiary'],
            ['text-muted',     'text-muted'],
            ['text-success',   'text-success'],
            ['text-warning',   'text-warning'],
            ['text-failure',   'text-failure'],
          ] as [string, string][]).map(([cls, label]) => (
            <p class={`${cls} font-semi text-lg`} style={{ margin: 0 }}>{label}</p>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Transform and decoration">
        <DemoBlock col raised>
          <p class="uppercase font-semi" style={{ margin: 0 }}>uppercase text</p>
          <p class="lowercase" style={{ margin: 0 }}>LOWERCASE TEXT</p>
          <p class="capitalize" style={{ margin: 0 }}>capitalize every word</p>
          <p class="italic" style={{ margin: 0 }}>italic text</p>
          <p class="underline" style={{ margin: 0 }}>underlined text</p>
          <p class="line-through" style={{ margin: 0 }}>strikethrough text</p>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Letter spacing">
        <DemoBlock col raised>
          <p class="tracking-tight text-lg font-semi" style={{ margin: 0 }}>tracking-tight  (−0.02em)</p>
          <p class="tracking-normal text-lg" style={{ margin: 0 }}>tracking-normal (0)</p>
          <p class="tracking-wide text-lg" style={{ margin: 0 }}>tracking-wide   (0.05em)</p>
          <p class="tracking-wider text-lg" style={{ margin: 0 }}>tracking-wider  (0.1em)</p>
          <p class="tracking-widest text-lg" style={{ margin: 0 }}>tracking-widest (0.15em)</p>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Heading helpers (.h1–.h6)">
        <DemoBlock col raised>
          <div class="h1" style={{ margin: 0 }}>h1 helper — 2rem bold</div>
          <div class="h2" style={{ margin: 0 }}>h2 helper — 1.5rem bold</div>
          <div class="h3" style={{ margin: 0 }}>h3 helper — 1.25rem semi</div>
          <div class="h4" style={{ margin: 0 }}>h4 helper — 1.125rem semi</div>
          <div class="h5" style={{ margin: 0 }}>h5 helper — 1.0625rem semi</div>
          <div class="h6" style={{ margin: 0 }}>h6 helper — 0.875rem semi</div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Truncation">
        <DemoBlock col raised>
          <p class="truncate" style={{ margin: 0, 'max-width': '24ch' }}>This is a very long title that will be truncated with an ellipsis.</p>
          <p class="no-wrap" style={{ margin: 0 }}>This line will never wrap regardless of container width.</p>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Prose container">
        <DemoBlock col raised>
          <article class="prose" style={{ width: '100%' }}>
            <h2>Getting started</h2>
            <p>Install PastelCSS directly from GitHub. npm publishing is planned for v1.0.0 stable.</p>
            <pre><code>bun add github:DebadityaMalakar/pastelcss-core</code></pre>
            <blockquote><p>Requires Bun ≥ 1.0 or any package manager that supports GitHub installs.</p></blockquote>
            <ul>
              <li>SCSS source in <code>src/scss/</code></li>
              <li>Pre-built CSS in <code>DOCS/public/pastel.css</code></li>
            </ul>
          </article>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
