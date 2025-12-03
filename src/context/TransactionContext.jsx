import { createContext,useState } from "react";

export const TransactionContext = createContext()

export default function TransactionProvider({children}){
    const[list,setList]=useState([]);

    return (
        <TransactionContext.Provider value={{list,setList}}>
            {children}
        </TransactionContext.Provider>
    );
}