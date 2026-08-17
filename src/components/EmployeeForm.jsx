// src/components/EmployeeForm.js

import React, { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Paper,
} from '@mui/material';

function EmployeeForm({ employee, onSubmit, onCancel, isEditing }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    salary: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        salary: employee.salary?.toString() || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        salary: '',
      });
    }

    setErrors({});
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'salary') {
      // Prevent negative values
      if (value === '' || Number(value) >= 0) {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Salary Validation
    if (formData.salary === '') {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary)) {
      newErrors.salary = 'Salary must be a valid number';
    } else if (Number(formData.salary) < 0) {
      newErrors.salary = 'Salary cannot be negative';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      salary: Number(formData.salary),
    };

    onSubmit(payload);
  };

  return (
    <Paper
      sx={{
        p: 3,
        mt: 2,
        bgcolor: 'background.paper',
      }}
    >
      <form onSubmit={handleSubmit}>
        {/* Name */}
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          margin="normal"
        />

        {/* Email */}
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          margin="normal"
        />

        {/* Salary */}
        <TextField
          fullWidth
          label="Salary"
          name="salary"
          type="number"
          value={formData.salary}
          onChange={handleChange}
          error={!!errors.salary}
          helperText={errors.salary}
          margin="normal"
          inputProps={{
            min: 0,
            step: '0.01',
          }}
          onKeyDown={(e) => {
            // Prevent -, +, e, E
            if (
              e.key === '-' ||
              e.key === '+' ||
              e.key === 'e' ||
              e.key === 'E'
            ) {
              e.preventDefault();
            }
          }}
        />

        <Box
          sx={{
            mt: 3,
            display: 'flex',
            gap: 1,
          }}
        >
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ minWidth: 100 }}
          >
            {isEditing ? 'Update' : 'Create'}
          </Button>

          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={onCancel}
            sx={{ minWidth: 100 }}
          >
            Cancel
          </Button>
        </Box>
      </form>
    </Paper>
  );
}

export default EmployeeForm;