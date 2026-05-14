import { useState } from 'react'
import Navbar from '../components/Navbar'

function AddExpense({

    transactions,
    setTransactions

}){

    const [title,setTitle] = useState('')
    const [amount,setAmount] = useState('')
    const [type,setType] = useState('expense')

    const handleSubmit = (e) => {

        e.preventDefault()

        const newTransaction = {
            title,
            amount,
            type
        }

        setTransactions([
            ...transactions,
            newTransaction
        ])

        setTitle('')
        setAmount('')
    }

    return(

        <div>

            <Navbar />

            <div className="p-10 flex justify-center">

                <form
                    onSubmit={handleSubmit}
                    className="bg-slate-900 p-10 rounded-2xl w-full max-w-[500px]"
                >

                    <h1 className="text-3xl font-bold mb-8">
                        Add Transaction
                    </h1>

                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        className="w-full p-4 rounded-lg bg-slate-800 mb-5"
                    />

                    <input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e)=>setAmount(e.target.value)}
                        className="w-full p-4 rounded-lg bg-slate-800 mb-5"
                    />

                    <select
                        value={type}
                        onChange={(e)=>setType(e.target.value)}
                        className="w-full p-4 rounded-lg bg-slate-800 mb-5"
                    >

                        <option value="income">
                            Income
                        </option>

                        <option value="expense">
                            Expense
                        </option>

                    </select>

                    <button
                        className="w-full bg-indigo-600 p-4 rounded-lg hover:bg-indigo-500 transition"
                    >
                        Add
                    </button>

                </form>

            </div>

        </div>

    )
}

export default AddExpense