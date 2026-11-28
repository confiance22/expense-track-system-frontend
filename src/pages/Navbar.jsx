import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '180px', height: '100vh', backgroundColor: '#101214', padding: '20px', boxSizing: 'border-box', color: '#ffffff' }}>
            <h3 className="font-bold">Sidebar</h3><br />
            <Link to="/expense-type" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>Add Expense Type</Link>
            <Link to="/expense-types" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>View Expense Types</Link>
            <Link to="/cost-centre" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>Add Cost Centre</Link>
            <Link to="/cost-centres" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>View Cost Centres</Link>
            <Link to="/finance-officer" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>Add Finance Officer</Link>
            <Link to="/finance-officers" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>View Finance Officers</Link>
            <Link to="/employee" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>Add Employee</Link>
            <Link to="/employees" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>View Employees</Link>
            <Link to="/expense-claim" className="navlink" style={{ display: 'block', marginBottom: '10px' }}>Add Expense Claim</Link>
            <Link to="/expense-claims" className="navlink" style={{ display: 'block' }}>View Expense Claims</Link>
        </div>
    );
}

export default Navbar;