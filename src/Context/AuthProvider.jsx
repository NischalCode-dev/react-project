import React, { createContext, useEffect, useState } from 'react'
import { GetLocalStorage, SetLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({ employees: [], admin: [] });

  useEffect(() => {
    const hasEmployees = localStorage.getItem('employees')
    const hasAdmin = localStorage.getItem('admin')

    if (!hasEmployees || !hasAdmin) {
      SetLocalStorage()
    }

    const { employees, admin } = GetLocalStorage()
    // console.log('Loaded from localStorage:', { employeesLength: employees.length, adminLength: admin.length })
    setUserData({ employees, admin })
  }, [])

  return (
    <AuthContext.Provider value={[userData,setUserData]}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
