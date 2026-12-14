import './App.css'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import UserProviderComp from './context/UserProvider'


function App() {

  return (
    <>

      <h1>Welcome to Context API</h1>
      <UserProviderComp>
        <Login />
        <br />
        <Dashboard />
      </UserProviderComp>

    </>
  )
}

export default App
