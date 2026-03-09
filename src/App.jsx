import { Wallet } from 'lucide-react'
import React from 'react'
import Balance from './components/balance';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { BudgetProvider } from './context/BudgetContext';

function App() {
  return (
   <BudgetProvider>
     <div className='min-h-screen bg-zinc-300'>
       <div className='container mx-auto px-4 py-8'>
         <div className='flex items-center justify-center gap-2 mb-8'>
          <Wallet size={32} className='text-blue' />
          <h1 className='text-3xl font-bold text-gray-800'>Budget Transaction</h1>
         </div>

         <Balance />
         <TransactionForm />
         <TransactionList />
       </div>
      </div>
   </BudgetProvider>
  )
}

export default App;

