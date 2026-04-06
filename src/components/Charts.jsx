import { Bar, Pie } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
)

function Charts({ transactions }) {

if (!transactions || transactions.length === 0) {
return <div>No chart data</div>
}

// income expense
const income = transactions
.filter(t => t.type === "income")
.reduce((sum, t) => sum + Number(t.amount || 0), 0)

const expense = transactions
.filter(t => t.type === "expense")
.reduce((sum, t) => sum + Number(t.amount || 0), 0)

const barData = {
labels: ["Income", "Expense"],
datasets: [
{
label: "Amount",
data: [income, expense],
backgroundColor: ["#2ecc71","#e74c3c"]
}
]
}

// category data
const categoryMap = {}

transactions.forEach(t => {
if(!categoryMap[t.category]){
categoryMap[t.category] = 0
}
categoryMap[t.category] += Number(t.amount || 0)
})

const pieData = {
labels: Object.keys(categoryMap),
datasets: [
{
data: Object.values(categoryMap),
backgroundColor:[
"#3498db",
"#9b59b6",
"#f1c40f",
"#e67e22",
"#1abc9c"
]
}
]
}

return(

<div className="charts">

<div className="chartBox">
<h3>Income vs Expense</h3>
<Bar data={barData}/>
</div>

<div className="chartBox">
<h3>Category Distribution</h3>
<Pie data={pieData}/>
</div>

</div>

)

}

export default Charts