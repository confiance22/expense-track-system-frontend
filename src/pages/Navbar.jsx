import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();

    const items = [
        ['/expense-type', 'Add Expense Type'],
        ['/expense-types', 'View Expense Types'],
        ['/cost-centre', 'Add Cost Centre'],
        ['/cost-centres', 'View Cost Centres'],
        ['/finance-officer', 'Add Finance Officer'],
        ['/finance-officers', 'View Finance Officers'],
        ['/employee', 'Add Employee'],
        ['/employees', 'View Employees'],
        ['/expense-claim', 'Add Expense Claim'],
        ['/expense-claims', 'View Expense Claims'],
    ];

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '180px', height: '100vh', backgroundColor: '#101214', padding: '20px', boxSizing: 'border-box', color: '#ffffff' }}>
            <h3 className="font-bold">Sidebar</h3><br />
            {items.map(([path, label]) => (
                <Link key={path} to={path} className={'navlink' + (location.pathname === path ? ' active' : '')} style={{ display: 'block', marginBottom: '10px' }}>{label}</Link>
            ))}
        </div>
    );
}

export default Navbar;