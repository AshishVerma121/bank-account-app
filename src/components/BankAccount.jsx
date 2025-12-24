import React from 'react'
import Button from './Button'
import { useReducer } from 'react'
const DEPOSIT_AMOUNT = 150
const WITHDRAW_AMOUNT = 50
const LOAN_AMOUNT = 5000
const initialState = {
    balance: 0,
    loan: 0,
    isActive: false,
}
function reducer(state, action) {
    switch(action.type) {
        case 'openAccount':
            return {
                ...state,
                balance:5000,
                isActive:true
            }
        case 'closeAccount':
            if(state.balance === 0 && state.loan === 0){
                return {
                    ...initialState
                }
            }
            return{
                ...state
            }
        case 'deposit':
            return {
                ...state,
                balance : state.balance + action.amount
            }
        case 'withdraw':
            return {
                ...state,
                balance: state.balance >= WITHDRAW_AMOUNT ? state.balance - action.amount : state.balance
            }
        case 'requestLoan':
            if(state.loan > 0){
                return {
                    ...state
                }
            }
            return{
                ...state,
                balance: state.balance + action.amount,
                loan: action.amount
            }
        case 'payLoan':
            if(state.loan>0)return {
                ...state,
                balance: state.balance - action.amount,
                loan: state.loan - action.amount
            }
            return {
                ...state
            }
        default:
            return state
    }
}
export default function BankAccount() {
    const [state,dispatch] = useReducer(reducer, initialState)
    const {balance, loan, isActive} = state
    return (
        <div>
            <h1>useReducer Bank Account</h1>
            <div>
                <label className='label'>Balance: </label>
                <span className='span'>{balance}</span>
            </div>

            <div>
                <label className='label'>Loan: </label>
                <span className='span'>{loan}</span>
            </div>

            <Button 
                onClick={() =>dispatch({type: 'openAccount'})} 
                disabled={isActive}>
                    Open account
            </Button>

            <div>
                <Button 
                    onClick={() => dispatch({type: 'deposit', amount: DEPOSIT_AMOUNT})} 
                    disabled={!isActive}>
                        Deposit {DEPOSIT_AMOUNT}
                </Button>
            </div>
            
            <div>
                <Button 
                    onClick={() =>dispatch({type: 'withdraw', amount: WITHDRAW_AMOUNT})} 
                    disabled={!isActive}>
                        Withdraw {WITHDRAW_AMOUNT}
                </Button>
            </div>
            
            <div>
                <Button 
                    onClick={() =>dispatch({type: 'requestLoan', amount: LOAN_AMOUNT})} 
                    disabled={!isActive}>
                        Request a loan of {LOAN_AMOUNT}
                </Button>
            </div>

            <div>
                <Button 
                    onClick={() => dispatch({type: 'payLoan' , amount: LOAN_AMOUNT})} disabled={!isActive}>
                        Pay loan
                </Button>
            </div>

            <Button 
                onClick={() => dispatch({type: 'closeAccount'})} 
                disabled={!isActive}>
                    Close account
            </Button>
            

        </div>
    )
}
