import React, { useState } from 'react'
import { useBudget } from '../context/BudgetContext';
import { fromJSON } from 'postcss';

const categories = [
    "Salary",
    "Freelance",
    "Investments",
    "Food",
    "Transport",
    "Entertainment",
    "Bills",
    "Shopping",
    "Other",
];


function TransactionForm() {
    const {addTransaction} = useBudget();


    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        type: "expenses",
        category: "Other",
    });

    const handleSubmit = (e)=>{
        e.preventDefault();
        
     if(!formData.description || !formData.amount) return;


       addTransaction({
        description: formData.description, 
        amount: parseFloat(formData.amount), 
        type:formData.type, 
        category: formData.category,
    });


        setFormData({
           description: "",
           amount: "",
           type: "expenses",
           category: "Other", 
        });
    };




  return (
    <form
     className='bg-white p-6 rounded-lg shadow-md mb-8' 
     onSubmit={handleSubmit}
    >
        <h2 className='text-xl font-semibold mb-4'>Add New Transaction</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Description
                </label>
                <input type='text' 
                className='w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500' 
                placeholder='Enter your Description' 
                value= {formData.description}
                onChange={(e) => 
                    setFormData({...formData, description: e.target.value})
                }
                />
            </div>

            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Amount
                </label>
                <input type='number' 
                className='w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500' 
                placeholder='Enter your Amount'
                value={formData.amount}
                onChange={(e) =>
                    setFormData({...formData, amount: e.target.value})
                } 
                />
            </div>

            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Type
                </label>
                <select className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                    value={formData.type}
                    onChange={(e) =>
                        setFormData({...formData, type: e.target.value})
                    }
                    >
                        
                    <option value="expenses">Expenses</option>
                    <option value="income">Income</option>
                </select> 
            </div> 

            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Category
                </label>
                <select className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) =>
                    setFormData({...formData, category: e.target.value})
                }
                >
                  {categories.map((cat)=>{
                     return (
                     <option value={cat} key={cat}>
                        {cat}
                     </option>
                     );
                  })}
                </select> 
            </div>     
        </div>
        <button className='mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-md hover: bg-blue-600 flex-items-center justify-center gap-2'>
            Add Transaction
        </button>
    </form>
  )
}

export default TransactionForm;
