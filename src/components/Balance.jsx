import { DollarSign } from 'lucide-react';
import React from 'react'
import { useBudget } from '../context/BudgetContext';

function Balance() {
  
  const { balance, income, expenses} = useBudget();

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
      <div className='bg-blue-300 p-6 rounded-lg shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
             <DollarSign size={32} className='text-gren-500' />
             <h2 className='text-2xl font-semibold'>Current Balance</h2>
          </div>
          <p className={`text-2xl font-bold ${
            balance >= 0 ? "text-black-500" : "text-red-500"}`}>
            ${balance.toFixed(2)}
          </p>
      </div>

      <div className='bg-green-300 p-6 rounded-lg shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
             <DollarSign size={32} className='text-gren-500' />
             <h2 className='text-2xl font-semibold'>Total Income</h2>
          </div>
          <p className='text-2xl font-bold'>${income.toFixed(2)}</p>
      </div>


      <div className='bg-red-300 p-6 rounded-lg shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
             <DollarSign size={32} className='text-gren-500' />
             <h2 className='text-2xl font-semibold'>Expenses</h2>
          </div>
          <p className='text-2xl font-bold'>${expenses.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default Balance;

