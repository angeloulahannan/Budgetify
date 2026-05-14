import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

function Login({

    setLoggedIn,
    setCurrentUser

}){

    const navigate = useNavigate()

    const [email,setEmail] = useState('')

    const [password,setPassword] = useState('')

    const handleLogin = () => {

        if(!email || !password){

            alert('Enter email and password')

            return
        }

        localStorage.setItem(
          'currentUser',
          email
        )

        setCurrentUser(email)

        setLoggedIn(true)

        navigate('/dashboard')
    }

    return(

        <div className="min-h-screen flex justify-center items-center bg-slate-950">

            <div className="bg-slate-900 p-10 rounded-2xl w-[400px] border border-slate-700 shadow-2xl">

                <h1 className="text-4xl font-bold text-center mb-8 text-indigo-400">
                    Budgetify
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="w-full p-4 rounded-lg bg-slate-800 mb-4"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="w-full p-4 rounded-lg bg-slate-800 mb-6"
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 p-4 rounded-lg transition"
                >
                    Login
                </button>

            </div>

        </div>

    )
}

export default Login