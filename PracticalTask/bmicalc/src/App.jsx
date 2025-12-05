import { useState } from 'react'
import './App.css'

function App() {

//   interest = (amount * (rate * 0.01))/months;
// total = ((amount/months) + interest);

const [amount,setAmount] = useState(0);
const [interest,setInterest] = useState(0);
const [loanterm,setLoanTerm] = useState(0);
 const [submitted,setSubmitted] = useState(false);
 let months = loanterm * 12;
 const Interest = (amount * (interest*0.01))/months;
 const Total = ((amount/months) + interest);

const handleSubmit = (e) => {
  e.preventDefault();
console.log("submitted","Interest",Interest,"Total",Total);
setSubmitted(true)
}


  return (
    <>
    <form className="w-full max-w-sm shadow p-5">
    <h1 className='mb-4 text-gray-500 font-bold'>EMI Calculator</h1>
    {/* field1? */}
  <div className="md:flex md:items-center mb-6">
    <div className="md:w-1/3">
      <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" htmlFor="loan-amount" >
        Loan Amount
      </label>
    </div>
    <div className="md:w-2/3">
      <input
      value={amount}
        onChange={(e)=>setAmount(e.target.value)}
       className="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-blue-500"
        id="loan-amount"
         type="number"
          min={0}
          />
    </div>
  </div>
{/* field2 */}
  <div className="md:flex md:items-center mb-6">
    <div className="md:w-1/3">
      <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" htmlFor="interest-rate">
        Annual Interest Rate
      </label>
    </div>
    <div className="md:w-2/3">
      <input 
      id="interest-rate"
       value={interest}
       onChange={(e) => setInterest(e.target.value)}
      className="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:blue-purple-500" 
       type="number" min={0}/>
    </div>
  </div>

  {/* field3 */}

  <div className="md:flex md:items-center mb-6">
    <div className="md:w-1/3">
      <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" htmlFor="loan-term">
        Loan Term
      </label>
    </div>
    <div className="md:w-2/3">
      <input 
       value={loanterm}
       onChange={(e) => setLoanTerm(e.target.value)}
      className="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-blue-500" id="loan-term" type="number" min={0}/>
    </div>
  </div>
 
  
  <div className="md:flex md:items-center">
    <div className="md:w-1/3"></div>
    <div className="md:w-2/3">
      <button className="shadow bg-blue-500 hover:bg-blue-400 focus:shadow-outline focus:outline-none text-white font-bold py-2 px-4 rounded" type="button" onClick={handleSubmit} >
        Calculate
      </button>
    </div>
  </div>
{submitted?
<>

<div className='text-left'>
  <p>Monthly Payment: {}</p>
  <p>Total Payment: {Total}</p>
  <p>Total Interest: {Interest}</p>
</div>
</> :<></>
} 
</form>


    </>
  )
}

export default App
