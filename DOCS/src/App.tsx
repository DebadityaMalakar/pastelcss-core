import { Router, Route } from '@solidjs/router'
import Layout from './components/Layout'
import Home from './pages/Home'
import DocPage from './pages/DocPage'

export default function App() {
  return (
    <Router root={Layout}>
      <Route path="/"                   component={Home} />
      <Route path="/getting-started"    component={DocPage} />
      <Route path="/themes"             component={DocPage} />
      <Route path="/components/:slug"   component={DocPage} />
      <Route path="/utilities/:slug"    component={DocPage} />
    </Router>
  )
}
