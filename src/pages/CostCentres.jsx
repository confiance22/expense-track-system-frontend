import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Button from '../components/Button';

function CostCentres() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [filtered, setFiltered] = useState([]);

    const load = () => {
        axios.get('http://localhost:8080/api/cost-centres/all').then((r) => { setItems(r.data); setFiltered(r.data); }).catch((e) => console.error(e));
    };
    useEffect(() => { load(); }, []);

    const handleSearch = () => {
        const result = items.filter((x) => (x.name || '').toLowerCase().includes(search.toLowerCase()) || String(x.centreNumber).includes(search));
        setFiltered(result);
    };

    const handleDelete = (id) => {
        axios.delete('http://localhost:8080/api/cost-centres/delete/' + id).then(() => { alert('Cost centre deleted'); load(); }).catch((e) => { console.error(e); alert('Failed to delete'); });
    };

    const handleUpdate = (x) => {
        localStorage.setItem('editCostCentre', JSON.stringify(x));
        window.location.href = '/cost-centre';
    };

    const boxStyle = { border: '2px solid black', margin: '100px auto', padding: '20px', width: '600px', borderRadius: '0px', backgroundColor: '#ffffff', color: '#000000' };

    return (
        <div style={boxStyle}>
            <h2 style={{ textAlign: 'center', fontSize: '24px' }} className="font-bold">All Cost Centres</h2>
            <div style={{ marginBottom: '10px' }}>
                <input style={{ border: '1px solid #000000', padding: '4px 8px', borderRadius: '0px', marginRight: '5px', width: '200px' }} type="text" placeholder="Search by name or number" value={search} onChange={(e) => setSearch(e.target.value)} />
                <button style={{ padding: '4px 14px', border: '1px solid #000000', backgroundColor: '#000000', color: '#ffffff', cursor: 'pointer', borderRadius: '0px' }} onClick={handleSearch}>Search</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Centre Number</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Name</th>
                    <th style={{ border: '1px solid #9ca3af', padding: '6px' }}>Action</th>
                </tr></thead>
                <tbody>
                    {filtered.map((x) => (
                        <tr key={x.id}>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.centreNumber}</td>
                            <td style={{ border: '1px solid #9ca3af', padding: '6px' }}>{x.name}</td>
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

export default CostCentres;