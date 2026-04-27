import React, { useEffect, useState } from "react";

function EmployeeForm({ onSave, editData }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    jobDescription: "",
    jobRole: "",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);

    setForm({
      firstName: "",
      lastName: "",
      jobTitle: "",
      jobDescription: "",
      jobRole: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>{editData ? "Edit Employee" : "Add Employee"}</h3>

      <div style={styles.field}>
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Job Title</label>
        <input
          type="text"
          name="jobTitle"
          value={form.jobTitle}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Job Description</label>
        <input
          type="text"
          name="jobDescription"
          value={form.jobDescription}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.field}>
        <label>Job Role</label>
        <input
          type="text"
          name="jobRole"
          value={form.jobRole}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" style={styles.button}>
        {editData ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
  button: {
    padding: "10px",
    cursor: "pointer",
  },
};

export default EmployeeForm;