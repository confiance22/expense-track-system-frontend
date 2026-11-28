import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function CostCentre() {
    const [centreNumber, setCentreNumber] = useState('');
    const [name, setName] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('editCostCentre');
        if (saved) {
            const x = JSON.parse(saved);
            setCentreNumber(x.centreNumber);
            setName(x.name);
            setEditId(x.id);
            localStorage.removeItem('editCostCentre');
        }
    }, []);

    const save = () => {
        const data = { centreNumber: Number(centreNumber), name };
        if (editId) {
            axios.put('http://localhost:8080/api/cost-centres/update/' + editId, data).then(() => { alert('Cost centre updated'); setEditId(null); setCentreNumber(''); setName(''); }).catch((e) => { console.error(e); alert('Failed to update'); });
        } else {
            axios.post('http://localhost:8080/api/cost-centres/save', data).then(() => { alert('Cost centre saved'); setCentreNumber(''); setName(''); }).catch((e) => { console.error(e); alert('Failed to save'); });
        }
    };

    return (
        <div style={{ border: '2px solid black', margin: '100px auto', padding: '30px', width: '350px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' }}>
            <h2 style={{ textAlign: 'center', fontSize: '30px' }} className="font-bold">Save Cost Centre</h2>
            <label style={{ marginLeft: '20px' }}>Centre number:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="number" placeholder="Enter number" value={centreNumber} onChange={(e) => setCentreNumber(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
            <div><Button buttonlabel={editId ? 'Update' : 'Save'} action={save} /></div>
        </div>
    );
}

export default CostCentre;