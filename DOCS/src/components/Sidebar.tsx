import { A } from '@solidjs/router'

const nav = [
  {
    heading: 'Overview',
    links: [
      { href: '/',                   label: 'Home' },
      { href: '/getting-started',    label: 'Getting Started' },
      { href: '/themes',             label: 'Themes' },
    ],
  },
  {
    heading: 'Components',
    links: [
      { href: '/components/accordion',     label: 'Accordion' },
      { href: '/components/alerts',        label: 'Alerts' },
      { href: '/components/button',        label: 'Button' },
      { href: '/components/card',          label: 'Card' },
      { href: '/components/dropdown',      label: 'Dropdown' },
      { href: '/components/footer',        label: 'Footer' },
      { href: '/components/gradient-text', label: 'Gradient Text' },
      { href: '/components/header',        label: 'Header' },
      { href: '/components/modal',         label: 'Modal' },
      { href: '/components/navbar',        label: 'Navbar' },
      { href: '/components/section',       label: 'Section' },
      { href: '/components/selection',     label: 'Selection' },
      { href: '/components/sidebar',       label: 'Sidebar' },
      { href: '/components/table',         label: 'Table' },
    ],
  },
  {
    heading: 'Utilities',
    links: [
      { href: '/utilities/spacing',    label: 'Spacing' },
      { href: '/utilities/typography', label: 'Typography' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside class="pastel__sidebar" aria-label="Documentation navigation">
      <nav class="pastel__sidebar__nav">
        {nav.map((section) => (
          <div class="pastel__sidebar__section">
            <span class="pastel__sidebar__heading">{section.heading}</span>
            <ul class="pastel__sidebar__list">
              {section.links.map((link) => (
                <li>
                  <A
                    href={link.href}
                    class="pastel__sidebar__link"
                    activeClass="pastel__sidebar__link--active"
                    end={link.href === '/'}
                    aria-current={undefined}
                  >
                    {link.label}
                  </A>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
