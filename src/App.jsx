import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import {
  useState,
  useEffect
} from 'react'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'

function App(){

  const [transactions,setTransactions] = useState([])

  const [loggedIn,setLoggedIn] = useState(() => {

    return localStorage.getItem('loggedIn') === 'true'

  })

  const [currentUser,setCurrentUser] = useState(

    localStorage.getItem('currentUser') || ''

  )

  useEffect(() => {

    if(currentUser){

      const savedTransactions =
        localStorage.getItem(
          `transactions_${currentUser}`
        )

      setTransactions(

        savedTransactions
        ? JSON.parse(savedTransactions)
        : []

      )

    }

  }, [currentUser])

  useEffect(() => {

    if(currentUser){

      localStorage.setItem(

        `transactions_${currentUser}`,

        JSON.stringify(transactions)

      )

    }

  }, [transactions,currentUser])

  useEffect(() => {

    localStorage.setItem(
      'loggedIn',
      loggedIn
    )

  }, [loggedIn])

  return(

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Login
              setLoggedIn={setLoggedIn}
              setCurrentUser={setCurrentUser}
            />
          }
        />

        <Route
          path="/dashboard"
          element={
            loggedIn
            ? (
              <Dashboard
                transactions={transactions}
                setTransactions={setTransactions}
              />
            )
            : <Navigate to="/" />
          }
        />

        <Route
          path="/add"
          element={
            loggedIn
            ? (
              <AddExpense
                transactions={transactions}
                setTransactions={setTransactions}
              />
            )
            : <Navigate to="/" />
          }
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App