import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function Employee() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [staffNumber, setStaffNumber] = useState('');
    const [email, setEmail] = useState('');
    const [jobTitle, setJobTitle] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('editEmployee');
        if (saved) {
            const x = JSON.parse(saved);
            setFirstName(x.firstName); setLastName(x.lastName); setStaffNumber(x.staffNumber); setEmail(x.email); setJobTitle(x.jobTitle);
            setEditId(x.id);
            localStorage.removeItem('editEmployee');
        }
    }, []);

    const save = () => {
        const data = { firstName, lastName, staffNumber, email, jobTitle };
        if (editId) {
            axios.put('http://localhost:8080/api/employees/update/' + editId, data).then(() => { alert('Employee updated'); setEditId(null); setFirstName(''); setLastName(''); setStaffNumber(''); setEmail(''); setJobTitle(''); }).catch((e) => { console.error(e); alert('Failed to update'); });
        } else {
            axios.post('http://localhost:8080/api/employees/save', data).then(() => { alert('Employee saved'); setFirstName(''); setLastName(''); setStaffNumber(''); setEmail(''); setJobTitle(''); }).catch((e) => { console.error(e); alert('Failed to save'); });
        }
    };

    return (
        <div style={{ border: '2px solid black', margin: '100px auto', padding: '30px', width: '350px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' }}>
            <h2 style={{ textAlign: 'center', fontSize: '30px' }} className="font-bold">Save Employee</h2>
            <label style={{ marginLeft: '20px' }}>First name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter first name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Last name:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Staff number:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter staff number" value={staffNumber} onChange={(e) => setStaffNumber(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Email:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />
            <label style={{ marginLeft: '20px' }}>Job title:</label><br />
            <input style={{ marginLeft: '20px', border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px' }} type="text" placeholder="Enter job title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
            <div><Button buttonlabel={editId ? 'Update' : 'Save'} action={save} /></div>
        </div>
    );
}

export default Employee;