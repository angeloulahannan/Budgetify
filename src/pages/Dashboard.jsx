import Navbar from '../components/Navbar'
import SummaryCards from '../components/SummaryCards'
import TransactionList from '../components/TransactionList'

function Dashboard({

    transactions,
    setTransactions

}){

    return(

        <div>

            <Navbar />

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-8">
                    Dashboard
                </h1>

                <SummaryCards
                    transactions={transactions}
                />

                <TransactionList
                    transactions={transactions}
                    setTransactions={setTransactions}
                />

            </div>

        </div>

    )
}

export default Dashboard