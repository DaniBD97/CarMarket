import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import InputField from '@/pages/add-listing/components/InputField'
import React, { useState } from 'react'

const FinancialCalculator = ({carInfo}) => {

    const [carPrice, setCarPrice] = useState(0);
    const [interestRate, setInterestRate] = useState(0);
    const [loanTerm, setLoanTerm] = useState(0);
    const [Payment, setPayment] = useState(0);
    const [totalPaymentMonth , setTotalPaymentMonth] = useState(0);


    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(price)
    }

    const CalculatePayment = () => {
        const Principal = carPrice-Payment;
        const MonthInterestRate = interestRate/1200; //Conver to Decimal
        
        const MonthPayment = (Principal*MonthInterestRate*Math.pow(1+MonthInterestRate, loanTerm))/
        (Math.pow(1+MonthInterestRate, loanTerm) - 1 );


        setTotalPaymentMonth(MonthPayment)
    }



    return (
        <section className='p-10 border rounded-xl shadow-md mt-7'>
            <h1 className='font-medium text-2xl'>Financial Calculator</h1>
            <article className='flex gap-3'>
                <div className='w-full '>
                    <label htmlFor="">Price $</label>
                    <Input type="number"  onChange={(e) => setCarPrice(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="">Interest Rate</label>
                    <Input type="number" onChange={(e) => setInterestRate(e.target.value)}/>
                </div>

            </article>

            <article className='flex gap-3'>
                <div className='w-full '>
                    <label htmlFor="">Loan term (Months)</label>
                    <Input type="number" onChange={(e) => setLoanTerm(e.target.value)}  />
                </div>
                <div>
                    <label htmlFor="">Down Payment</label>
                    <Input type="number" onChange={(e) => setPayment(e.target.value)} />
                </div>

            </article>
            {totalPaymentMonth>0&& <h1 className='font-bold text-2xl mt-5'>Your Monthly Payment is: {formatPrice(totalPaymentMonth)}</h1>}
           
            <Button onClick={CalculatePayment} className='w-full mt-5' size='lg'>Calculate</Button>

        </section>
    )
}

export default FinancialCalculator