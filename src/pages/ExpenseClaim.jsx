import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function ExpenseClaim() {
    const [claimDate, setClaimDate] = useState('');
    const [status, setStatus] = useState('SUBMITTED');
    const [amount, setAmount] = useState('');
    const [purpose, setPurpose] = useState('');
    const [employeeId, setEmployeeId] = useState('');
    const [financeOfficerId, setFinanceOfficerId] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('editExpenseClaim');
        if (saved) {
            const x = JSON.parse(saved);
            setClaimDate(x.claimDate); setStatus(x.status); setAmount(x.amount); setPurpose(x.purpose);
            setEmployeeId(x.employee ? x.employee.id : '');
            setFinanceOfficerId(x.financeOfficer ? x.financeOfficer.id : '');
            setEditId(x.id);
            localStorage.removeItem('editExpenseClaim');
        }
    }, []);

    const save = () => {
        const data = { claimDate, status, amount: Number(amount), purpose, employee: employeeId ? { id: employeeId } : null, financeOfficer: financeOfficerId ? { id: financeOfficerId } : null };
        if (editId) {
            axios.put('http://localhost:8080/api/expense-claims/update/' + editId, data).then(() => { alert('Expense claim updated'); setEditId(null); setClaimDate(''); setStatus('SUBMITTED'); setAmount(''); setPurpose(''); setEmployeeId(''); setFinanceOfficerId(''); }).catch((e) => { console.error(e); alert('Failed to update'); });
        } else {
            axios.post('http://localhost:8080/api/expense-claims/save', data).then(() => { alert('Expense claim saved'); setClaimDate(''); setStatus('SUBMITTED'); setAmount(''); setPurpose(''); setEmployeeId(''); setFinanceOfficerId(''); }).catch((e) => { console.error(e); alert('Failed to save'); });
        }
    };

    return (
        <div style={{ border: '2px solid black', margin: '100px auto', padding: '30px', width: '400px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' }}>
            <h2 style={{ textAlign: 'center', fontSize: '30px' }} className="font-bold">Save Expense Claim</h2>
            <label style={{ marginLeft: '20px' }}>Claim date:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="date" value={claimDate} onChange={(e) => setClaimDate(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Status:</label><br />
            <select style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="SUBMITTED">SUBMITTED</option>
                <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                <option value="REIMBURSED">REIMBURSED</option>
                <option value="REJECTED">REJECTED</option>
            </select>
            <br />
            <label style={{ marginLeft: '20px' }}>Amount:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Purpose:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Employee id:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter employee id" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Finance officer id:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter finance officer id" value={financeOfficerId} onChange={(e) => setFinanceOfficerId(e.target.value)} />
            <div><Button buttonlabel={editId ? 'Update' : 'Save'} action={save} /></div>
        </div>
    );
}

export default ExpenseClaim;