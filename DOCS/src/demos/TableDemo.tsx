import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

const ROWS = [
  { name: 'Alice Chen',  dept: 'Engineering', status: 'success' as const, statusLabel: 'Active',     tasks: 12 },
  { name: 'Bob Tanaka',  dept: 'Design',       status: 'warning' as const, statusLabel: 'On leave',   tasks: 3  },
  { name: 'Carol Smith', dept: 'Marketing',    status: 'failure' as const, statusLabel: 'Inactive',   tasks: 0  },
  { name: 'David Park',  dept: 'Engineering',  status: 'success' as const, statusLabel: 'Active',     tasks: 8  },
  { name: 'Eve Larsson', dept: 'Design',       status: 'primary' as const, statusLabel: 'Onboarding', tasks: 2  },
]

export default function TableDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Striped + hover">
        <DemoBlock col raised>
          <div class="pastel__table-wrap" style={{ width: '100%' }}>
            <table class="pastel__table pastel__table--striped pastel__table--hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th class="pastel__table__col--center">Status</th>
                  <th class="pastel__table__col--num">Tasks</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(row => (
                  <tr>
                    <td>{row.name}</td>
                    <td>{row.dept}</td>
                    <td class="pastel__table__col--center">
                      <span class={`pastel__table__badge pastel__table__badge--${row.status}`}>
                        {row.statusLabel}
                      </span>
                    </td>
                    <td class="pastel__table__col--num tabular-nums">{row.tasks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Row states">
        <DemoBlock col raised>
          <div class="pastel__table-wrap" style={{ width: '100%' }}>
            <table class="pastel__table pastel__table--bordered">
              <thead>
                <tr><th>State</th><th>Description</th></tr>
              </thead>
              <tbody>
                <tr class="pastel__table__row--active"><td>Active</td><td>Selected or highlighted row</td></tr>
                <tr class="pastel__table__row--success"><td>Success</td><td>Completed or approved</td></tr>
                <tr class="pastel__table__row--warning"><td>Warning</td><td>Needs attention</td></tr>
                <tr class="pastel__table__row--failure"><td>Failure</td><td>Failed or rejected</td></tr>
                <tr class="pastel__table__row--muted"><td>Muted</td><td>De-emphasised row</td></tr>
              </tbody>
            </table>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Compact with footer">
        <DemoBlock col raised>
          <div class="pastel__table-wrap" style={{ width: '100%', 'max-width': '28rem' }}>
            <table class="pastel__table pastel__table--striped pastel__table--compact">
              <thead>
                <tr>
                  <th>Item</th>
                  <th class="pastel__table__col--num">Qty</th>
                  <th class="pastel__table__col--num">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Widget A</td><td class="pastel__table__col--num tabular-nums">3</td><td class="pastel__table__col--num tabular-nums">$30.00</td></tr>
                <tr><td>Widget B</td><td class="pastel__table__col--num tabular-nums">1</td><td class="pastel__table__col--num tabular-nums">$15.00</td></tr>
                <tr><td>Widget C</td><td class="pastel__table__col--num tabular-nums">2</td><td class="pastel__table__col--num tabular-nums">$24.00</td></tr>
              </tbody>
              <tfoot>
                <tr><td colspan="2">Total</td><td class="pastel__table__col--num tabular-nums">$69.00</td></tr>
              </tfoot>
            </table>
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
