import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '200px', height: '100vh', backgroundColor: '#101214', padding: '20px', boxSizing: 'border-box', color: '#ffffff' }}>
            <h3 className="font-bold">Sidebar</h3><br />
            <Link to="/expense-type" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>Add Expense Type</Link>
            <Link to="/expense-types" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>View Expense Types</Link>
            <Link to="/cost-centre" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>Add Cost Centre</Link>
            <Link to="/cost-centres" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>View Cost Centres</Link>
            <Link to="/finance-officer" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>Add Finance Officer</Link>
            <Link to="/finance-officers" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>View Finance Officers</Link>
            <Link to="/employee" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>Add Employee</Link>
            <Link to="/employees" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>View Employees</Link>
            <Link to="/expense-claim" style={{ display: 'block', marginBottom: '10px', color: '#ffffff' }}>Add Expense Claim</Link>
            <Link to="/expense-claims" style={{ display: 'block', color: '#ffffff' }}>View Expense Claims</Link>
        </div>
    );
}

export default Navbar;