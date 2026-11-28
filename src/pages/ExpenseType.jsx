import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function ExpenseType() {
    const [name, setName] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('editExpenseType');
        if (saved) {
            const x = JSON.parse(saved);
            setName(x.name);
            setEditId(x.id);
            localStorage.removeItem('editExpenseType');
        }
    }, []);

    const save = () => {
        const data = { name };
        if (editId) {
            axios.put('http://localhost:8080/api/expense-types/update/' + editId, data).then(() => { alert('Expense type updated'); setEditId(null); setName(''); }).catch((e) => { console.error(e); alert('Failed to update'); });
        } else {
            axios.post('http://localhost:8080/api/expense-types/save', data).then(() => { alert('Expense type saved'); setName(''); }).catch((e) => { console.error(e); alert('Failed to save'); });
        }
    };

    return (
        <div style={{ border: '2px solid black', margin: '100px auto', padding: '30px', width: '350px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' }}>
            <h2 style={{ textAlign: 'center', fontSize: '30px' }} className="font-bold">Save Expense Type</h2>
            <label style={{ marginLeft: '20px' }}>Name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
            <div><Button buttonlabel={editId ? 'Update' : 'Save'} action={save} /></div>
        </div>
    );
}

export default ExpenseType;