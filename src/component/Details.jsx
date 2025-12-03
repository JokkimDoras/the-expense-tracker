import { useContext, useEffect } from "react"
import { TransactionContext } from "../context/TransactionContext"
import { MdOutlineDelete } from "react-icons/md";

export default function Details () {
    const { list,setList } = useContext(TransactionContext);


const profit =list
.filter ((item) => item.type === 'Income')
.reduce((total,item) => total +Number(item.amount),0);

const used = list
.filter((item) => item.type === "Expense")
.reduce((total, item) => total + Number(item.amount), 0);

const balance = profit-used;

useEffect(() => {
 const loadData = async () => {
    const res = await fetch('http://localhost:3000/users');
    const data = await res.json();
    setList(data);
 };

 loadData();
},[]);

    const removeList = async(id) => {
        await fetch(`http://localhost:3000/users/${id}`,{
            method:"DELETE",
        })
        setList(prev => prev.filter(item => item.id !== id))
    }
    
    const renderTable = list.map((item,index) => {
        if(item.amount && item.type){
            return <tr key={index}>
            <td>{item.date || '-'}</td>
            <td>{item.type}</td>
            <td>{item.category || '-'}</td>
            <td>₹{item.amount}</td>
            <td onClick={() => removeList(item.id)}><MdOutlineDelete className='icons' color="red" size={20}/></td>
        </tr>
        }else{
            throw new Error('Amount and Type must be provide')
        }
       
    })
    return <div>
        <table className="transaction-table">
            <thead>
                <tr>

                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
                </tr>

            </thead>
            <tbody>
                {renderTable}
            </tbody>
        </table>
        <div className="div-total">
            <h2>Total:₹{balance}</h2>
        </div>
        </div>
}