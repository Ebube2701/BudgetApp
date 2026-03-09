import { Trash, Trash2 } from 'lucide-react';
import React from 'react'
import { useBudget } from '../context/BudgetContext';

function TransactionList() {
  const { transactions, deleteTransaction} = useBudget();
   console.log(transactions);


  return (
    <div className='bg-white rounded-lg shadow-md'>
        <div className='overflow-x-auto'>
            <table className='w-full'>
                <thead className='bg-gray-50'>
                    <tr>
                        <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide'>
                            Date
                        </th>
                        <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide'>
                            Description
                        </th>
                        <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide'>
                            Category
                        </th>
                        <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide'>
                            Amount
                        </th>        
                        <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide'>
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody className='bg-white divide-y divide-gray-200'>
                 {transactions.map((transaction) => {
                   return(
                   <tr className='hover:bg-gray-50' key={transaction.id}>
                        <td className='px-6 py-4 whitespace-nowrap'>
                            {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td className='px-6 py-4 whitespace-nowrap' >
                            {transaction.description}
                        </td>
                        <td className='px-6 py-4 whitespace-nowrap'>
                            {transaction.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap ${ 
                           transaction.type === "expenses"
                           ? "text-red-500"
                           : "text-green-500"
                        }`}
                        >
                            {transaction.type === "income" ? "+" : "-"}
                            {transaction.amount}
                        </td>
                        <td className='px-6 py-4 whitespace-nowrap'>
                          <button className='text-red-500 hover:text-red-700' 
                           onClick={()=> deleteTransaction(transaction.id)}
                           >
                             <Trash2 />
                          </button>
                       </td>
                    </tr> 
                   );
                 })} 
                </tbody>
            </table>
        </div> 
    </div>
  );
};

export default TransactionList;
