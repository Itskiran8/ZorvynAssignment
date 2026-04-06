function Insights({transactions}){

let expenses = transactions.filter(t=>t.type==="expense")

let max = Math.max(...expenses.map(e=>e.amount))

let highest = expenses.find(e=>e.amount===max)

return(

<div className="insightBox">

<h3>Insights</h3>

<p>
Highest spending category : {highest.category} (₹{highest.amount})
</p>

</div>

)

}

export default Insights