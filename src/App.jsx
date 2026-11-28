import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './pages/Navbar'
import ExpenseType from './pages/ExpenseType'
import ExpenseTypes from './pages/ExpenseTypes'
import CostCentre from './pages/CostCentre'
import CostCentres from './pages/CostCentres'
import FinanceOfficer from './pages/FinanceOfficer'
import FinanceOfficers from './pages/FinanceOfficers'
import Employee from './pages/Employee'
import Employees from './pages/Employees'
import ExpenseClaim from './pages/ExpenseClaim'
import ExpenseClaims from './pages/ExpenseClaims'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<ExpenseTypes />} />
        <Route path="/expense-type" element={<ExpenseType />} />
        <Route path="/expense-types" element={<ExpenseTypes />} />
        <Route path="/cost-centre" element={<CostCentre />} />
        <Route path="/cost-centres" element={<CostCentres />} />
        <Route path="/finance-officer" element={<FinanceOfficer />} />
        <Route path="/finance-officers" element={<FinanceOfficers />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/expense-claim" element={<ExpenseClaim />} />
        <Route path="/expense-claims" element={<ExpenseClaims />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App