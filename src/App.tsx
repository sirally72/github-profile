import { Route, Switch } from 'wouter'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Layout } from '@/components/Layout'
import Home from '@/pages/Home'
import Profile from '@/pages/Profile'

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Switch>
          <Route path="/">
            <Home />
          </Route>
          <Route path="/u/:login">
            <Profile />
          </Route>
        </Switch>
      </Layout>
    </ThemeProvider>
  )
}
