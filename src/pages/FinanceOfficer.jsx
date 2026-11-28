import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function FinanceOfficer() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [costCentreId, setCostCentreId] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('editFinanceOfficer');
        if (saved) {
            const x = JSON.parse(saved);
            setFirstName(x.firstName); setLastName(x.lastName); setEmail(x.email);
            setCostCentreId(x.costCentre ? x.costCentre.id : '');
            setEditId(x.id);
            localStorage.removeItem('editFinanceOfficer');
        }
    }, []);

    const save = () => {
        const data = { firstName, lastName, email, costCentre: costCentreId ? { id: costCentreId } : null };
        if (editId) {
            axios.put('http://localhost:8080/api/finance-officers/update/' + editId, data).then(() => { alert('Finance officer updated'); setEditId(null); setFirstName(''); setLastName(''); setEmail(''); setCostCentreId(''); }).catch((e) => { console.error(e); alert('Failed to update'); });
        } else {
            axios.post('http://localhost:8080/api/finance-officers/save', data).then(() => { alert('Finance officer saved'); setFirstName(''); setLastName(''); setEmail(''); setCostCentreId(''); }).catch((e) => { console.error(e); alert('Failed to save'); });
        }
    };

    return (
        <div style={{ border: '2px solid black', margin: '100px auto', padding: '30px', width: '350px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' }}>
            <h2 style={{ textAlign: 'center', fontSize: '30px' }} className="font-bold">Save Finance Officer</h2>
            <label style={{ marginLeft: '20px' }}>First name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter first name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Last name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Email:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Cost centre id:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter cost centre id" value={costCentreId} onChange={(e) => setCostCentreId(e.target.value)} />
            <div><Button buttonlabel={editId ? 'Update' : 'Save'} action={save} /></div>
        </div>
    );
}

export default FinanceOfficer;