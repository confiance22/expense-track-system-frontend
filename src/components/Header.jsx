import React from 'react'

function Header() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px', textAlign: 'center'}}>
         <h3 className='font-bold' style={{fontSize:"20px"}}>Expense Tracking System</h3>
         <p>"This is a system that is going to help manage expenses, claims, and reimbursements efficiently."</p>
    </div>
  )
}

export default Header