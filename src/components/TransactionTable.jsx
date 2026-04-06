import {useState} from "react"

function TransactionTable({transactions}){

const [search,setSearch] = useState("")

let filtered = transactions.filter(t =>
t.category?.toLowerCase().includes(search.toLowerCase())
)

return(

<div>

<input
className="search"
placeholder="Search category..."
onChange={(e)=>setSearch(e.target.value)}
/>

<table>

<thead>

<tr>
<th>Date</th>
<th>Amount</th>
<th>Category</th>
<th>Type</th>
</tr>

</thead>

<tbody>

{filtered.map(t=>(
<tr key={t.id}>
<td>{t.date}</td>
<td>₹{t.amount}</td>
<td>{t.category}</td>
<td>{t.type}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default TransactionTable