function SummaryCards({transactions}){

let income = transactions
.filter(t => t.type==="income")
.reduce((a,b)=>a+b.amount,0)

let expense = transactions
.filter(t => t.type==="expense")
.reduce((a,b)=>a+b.amount,0)

let balance = income-expense

return(

<div className="cards">

<div className="card">
<h3>Total Balance</h3>
<p>₹{balance}</p>
</div>

<div className="card">
<h3>Total Income</h3>
<p>₹{income}</p>
</div>

<div className="card">
<h3>Total Expense</h3>
<p>₹{expense}</p>
</div>

</div>

)

}

export default SummaryCards