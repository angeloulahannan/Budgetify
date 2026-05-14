function TransactionList({

    transactions,
    setTransactions

}){

    const deleteTransaction = (indexToDelete) => {

        const updated = transactions.filter(
            (_,index)=>index !== indexToDelete
        )

        setTransactions(updated)
    }

    return(

        <div className="bg-slate-900 mt-10 p-6 rounded-2xl shadow-xl">

            <h1 className="text-2xl font-bold mb-6">
                Recent Transactions
            </h1>

            {
                transactions.map((item,index)=>(

                    <div
                        key={index}
                        className="flex justify-between items-center bg-slate-800 p-4 rounded-xl mb-4"
                    >

                        <div>

                            <h2 className="text-lg">
                                {item.title}
                            </h2>

                            <p className="text-gray-400">
                                {item.type}
                            </p>

                        </div>

                        <div className="flex items-center gap-5">

                            <h2
                                className={
                                    item.type === 'income'
                                    ? 'text-green-400'
                                    : 'text-red-400'
                                }
                            >
                                ₹{item.amount}
                            </h2>

                            <button
                                onClick={()=>deleteTransaction(index)}
                                className="bg-red-500 px-3 py-1 rounded-lg"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))
            }

        </div>

    )
}

export default TransactionList