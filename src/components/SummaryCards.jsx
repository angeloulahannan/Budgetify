import {
 FaWallet,
 FaArrowUp,
 FaArrowDown
} from 'react-icons/fa'

function SummaryCards({ transactions }){

    const income = transactions
      .filter(item => item.type === 'income')
      .reduce((acc,item)=>acc + Number(item.amount),0)

    const expense = transactions
      .filter(item => item.type === 'expense')
      .reduce((acc,item)=>acc + Number(item.amount),0)

    const balance = income - expense

    return(

        <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-slate-900 p-6 rounded-2xl shadow-xl">

                <FaWallet className="text-3xl text-indigo-400 mb-4" />

                <h2 className="text-gray-400">
                    Balance
                </h2>

                <h1 className="text-3xl font-bold">
                    ₹{balance}
                </h1>

            </div>

            <div className="bg-slate-900 p-6 rounded-2xl shadow-xl">

                <FaArrowUp className="text-3xl text-green-400 mb-4" />

                <h2 className="text-gray-400">
                    Income
                </h2>

                <h1 className="text-3xl font-bold">
                    ₹{income}
                </h1>

            </div>

            <div className="bg-slate-900 p-6 rounded-2xl shadow-xl">

                <FaArrowDown className="text-3xl text-red-400 mb-4" />

                <h2 className="text-gray-400">
                    Expense
                </h2>

                <h1 className="text-3xl font-bold">
                    ₹{expense}
                </h1>

            </div>

        </div>

    )
}

export default SummaryCards