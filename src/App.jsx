import React from 'react'
import Login from './components/Auth/Login'
import Employeedashboard from './components/Dashboard/Employeedashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { useState, useContext } from 'react'
import { AuthContext } from './Context/AuthProvider'
import { useEffect } from 'react'

const App = () => {
  const [user, setUser] = useState(null);
  const [LoggedInUser, setLoggedInUser] = useState(null);
  const [userData,setUserData] = useContext(AuthContext);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (storedUser?.role) {
      setUser(storedUser.role);
      setLoggedInUser(storedUser);
    }
  }, []);

  const handleLogin = (email, password) => {
    // Check admin login
    const admin = userData.admin.find(
      (adm) => adm.email === email && adm.password === password
    );
    if (admin) {
      const adminUser = { role: 'admin', firstName: admin.firstName, email: admin.email };
      setUser('admin');
      setLoggedInUser(adminUser);
      localStorage.setItem('loggedInUser', JSON.stringify(adminUser));
      return;
    }

    // Check employee login
    if (userData.employees) {
      const employee = userData.employees.find(
        (emp) => emp.email === email && emp.password === password
      );
      if (employee) {
        setUser('employee');
        setLoggedInUser(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ ...employee, role: 'employee' }));
        return;
      }
    }

    alert('Invalid credentials');
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setLoggedInUser(null);
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' ? <AdminDashboard data={LoggedInUser} onLogout={handleLogout} /> : user === 'employee' ? <Employeedashboard data={LoggedInUser} onLogout={handleLogout} /> : null}
    </>
  );
}


export default App
