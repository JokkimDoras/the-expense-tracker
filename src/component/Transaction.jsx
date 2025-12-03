import { useContext,useState,useRef, useEffect } from "react"
import { TransactionContext } from "../context/TransactionContext";


export default function Transaction () {

    const { list,setList } = useContext(TransactionContext)
    const [type,setType]=useState('');
    const [amount,setAmount]=useState('')
    const [category,setCategory]=useState('')
    const [date,setDate]=useState('');

const typeRef = useRef();
const amountRef = useRef();


const addTransaction = async(e) => {
   e.preventDefault();

   if(!type){
    typeRef.current.focus();
    return;
   }

   if(!amount) {
    amountRef.current.focus();
    return;
   }

   const newEntry = {type,amount:Number(amount),category,date};
    const res =await fetch('http://localhost:3000/users',{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(newEntry)
    })
    const saved = await res.json();
    setList(prev => [...prev,saved])

  setType('')
  setAmount('')
  setCategory('')
  setDate('')
}
    return (
    <div>
      <form onSubmit={addTransaction}>
      <select ref={typeRef} value={type} onChange={(e) => setType(e.target.value)}>
  <option value="">Select Type</option>
  <option value="Income">Income</option>
  <option value="Expense">Expense</option>
</select>

        <h5>Amount</h5>

        <input ref={amountRef} type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <h5>Category</h5>

        <input value={category} onChange={(e) => setCategory(e.target.value)} />
        <h5>Date</h5>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="add">Add</button>
      </form>
    </div>
  );
}