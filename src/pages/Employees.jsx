import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function Employees() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [filtered, setFiltered] = useState([]);

    const load = () => {
        axios.get('http://localhost:8080/api/employees/all').then((r) => { setItems(r.data); setFiltered(r.data); }).catch((e) => console.error(e));
    };
    useEffect(() => { load(); }, []);

    const handleSearch = () => {
        const result = items.filter((x) => (x.firstName || '').toLowerCase().includes(search.toLowerCase()) || (x.lastName || '').toLowerCase().includes(search.toLowerCase()) || (x.staffNumber || '').includes(search));
        setFiltered(result);
    };

    const handleDelete = (id) => {
        axios.delete('http://localhost:8080/api/employees/delete/' + id).then(() => { alert('Employee deleted'); load(); }).catch((e) => { console.error(e); alert('Failed to delete'); });
    };

    const handleUpdate = (x) => {
        localStorage.setItem('editEmployee', JSON.stringify(x));
        window.location.href = '/employee';
    };

    const boxStyle = { border: '2px solid black', margin: '100px auto', padding: '20px', width: '700px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' };

    return (
        <div style={boxStyle}>
            <h2 style={{ textAlign: 'center', fontSize: '24px' }} className="font-bold">All Employees</h2>
            <div style={{ marginBottom: '10px' }}>
                <input style={{ border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px', marginRight: '5px', width: '200px' }} type="text" placeholder="Search by name or staff number" value={search} onChange={(e) => setSearch(e.target.value)} />
                <button style={{ padding: '4px 14px', border: '1px solid #000000', backgroundColor: '#000000', color: '#ffffff', cursor: 'pointer', borderRadius: '0px' }} onClick={handleSearch}>Search</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>First Name</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Last Name</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Staff Number</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Job Title</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Action</th>
                </tr></thead>
                <tbody>
                    {filtered.map((x) => (
                        <tr key={x.id}>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.firstName}</td>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.lastName}</td>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.staffNumber}</td>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.jobTitle}</td>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>
                                <Button buttonlabel="Update" action={() => handleUpdate(x)} />
                                <Button buttonlabel="Delete" action={() => handleDelete(x.id)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Employees;