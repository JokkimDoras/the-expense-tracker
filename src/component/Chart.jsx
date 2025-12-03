import { useContext } from "react"
import { TransactionContext } from "../context/TransactionContext"
import { PieChart,Pie,Cell,Tooltip,Legend } from "recharts";

export default function Chart () {
const { list } = useContext(TransactionContext);

const income = list
.filter((item) => item.type === "Income")
.reduce((t, i) => t + Number(i.amount), 0);

const expense = list
.filter((item) => item.type === "Expense")
.reduce((t, i) => t + Number(i.amount), 0);

const data = [
    {name:"Income",value:income},
    {name:'Expense',value:expense}
]

const COLORS = ['#4CAF50','#F44336']


    return <div style={{
        display:'flex',
        justifyContent:'center',
        marginTop:'20px',
        border:'2px solid #ddd',
        borderRadius:'10px'
    }}>
        <PieChart width={300} height={300}>
            <Pie data={data} cx='50px' cy='50px' outerRadius={100} fill="#8884d8" dataKey='value' label>
                {data.map((entry,index) => (
                    <Cell key={index} fill={COLORS[index]}/>
                ))}
            </Pie>
     <Tooltip/>
     <Legend/>
        </PieChart>
        </div>
}