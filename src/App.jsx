import React, { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update Employee
  const handleSave = (employee) => {
    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = employee;
      setEmployees(updated);
      setEditIndex(null);
    } else {
      setEmployees([...employees, employee]);
    }
  };

  // Delete Employee
  const handleDelete = (index) => {
    const filtered = employees.filter((_, i) => i !== index);
    setEmployees(filtered);
  };

  // Edit Employee
  const handleEdit = (index) => {
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management System</h2>

      <EmployeeForm
        onSave={handleSave}
        editData={editIndex !== null ? employees[editIndex] : null}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;