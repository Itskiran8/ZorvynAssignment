import { useState } from "react"
import "./App.css"

import transactionsData from "./data/transactions"

import SummaryCards from "./components/SummaryCards"
import TransactionTable from "./components/TransactionTable"
import RoleSwitcher from "./components/RoleSwitcher"
import Charts from "./components/Charts"
import Insights from "./components/Insights"

function App(){

  const [transactions,setTransactions] = useState(transactionsData)
  const [role,setRole] = useState("viewer")

  // form states
  const [date,setDate] = useState("")
  const [amount,setAmount] = useState("")
  const [category,setCategory] = useState("")
  const [type,setType] = useState("income")


  const addTransaction = () => {

    if(!date || !amount || !category){
      alert("Please fill all fields")
      return
    }

    const newTransaction = {
      id: transactions.length + 1,
      date: date,
      amount: Number(amount),
      category: category,
      type: type
    }

    setTransactions([...transactions,newTransaction])

    // clear form
    setDate("")
    setAmount("")
    setCategory("")
    setType("income")
  }


  return(

  <div className="container">

  <h1>Financial Dashboard</h1>

  <RoleSwitcher role={role} setRole={setRole}/>

  <SummaryCards transactions={transactions}/>

  {/* charts optional */}
  {/* <Charts transactions={transactions}/> */}

  {role==="admin" &&

  <div className="formBox">

  <h3>Add Transaction</h3>

  <input
  type="date"
  value={date}
  onChange={(e)=>setDate(e.target.value)}
  />

  <input
  type="number"
  placeholder="Amount"
  value={amount}
  onChange={(e)=>setAmount(e.target.value)}
  />

  <input
  type="text"
  placeholder="Category"
  value={category}
  onChange={(e)=>setCategory(e.target.value)}
  />

  <select
  value={type}
  onChange={(e)=>setType(e.target.value)}
  >

  <option value="income">Income</option>
  <option value="expense">Expense</option>

  </select>

  <button className="addBtn" onClick={addTransaction}>
  Add Transaction
  </button>

  </div>

  }

  <TransactionTable transactions={transactions}/>

  <Insights transactions={transactions}/>

  </div>

  )

}

export default App