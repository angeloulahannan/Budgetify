import {

  Link,
  useNavigate

} from 'react-router-dom'

function Navbar(){

    const navigate = useNavigate()

    const logout = () => {

        localStorage.removeItem('loggedIn')

        localStorage.removeItem('currentUser')

        navigate('/')
    }

    return(

        <nav className="bg-slate-900 border-b border-slate-800 px-10 py-5 flex justify-between items-center">

            <h1 className="text-2xl font-bold text-indigo-400">
                Budgetify
            </h1>

            <div className="flex gap-8 items-center">

                <Link to="/dashboard">
                    Dashboard
                </Link>

                <Link to="/add">
                    Add Expense
                </Link>

                <button
                    onClick={logout}
                    className="bg-red-500 px-4 py-2 rounded-lg"
                >
                    Logout
                </button>

            </div>

        </nav>

    )
}

export default Navbar