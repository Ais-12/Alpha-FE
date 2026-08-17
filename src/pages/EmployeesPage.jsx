// src/pages/EmployeesPage.js
import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Alert,
  Button,
  Drawer,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Paper,
} from '@mui/material';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeForm from '../components/EmployeeForm';
import { employeeApi } from '../api/employeeApi';

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null); // for edit
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text: '' }

  // Offcanvas (Drawer) state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('create'); // 'create' | 'edit'

  // Delete confirmation modal state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await employeeApi.list();
      const data = res.data || [];

      // Normalize salary to number
      const normalized = data.map((e) => ({
        ...e,
        salary: typeof e.salary === 'string' ? parseFloat(e.salary) : e.salary,
      }));

      setEmployees(normalized);
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'Failed to load employees. Ensure backend is running.',
      });
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const openCreateDrawer = () => {
    setDrawerMode('create');
    setSelected(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (employee) => {
    setDrawerMode('edit');
    setSelected(employee);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelected(null);
  };

  const handleCreate = async (data) => {
    try {
      const res = await employeeApi.create(data);
      setMessage({ type: 'success', text: 'Employee created successfully.' });
      setEmployees((prev) => [...prev, res.data]);
      closeDrawer();
      fetchEmployees();
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.non_field_errors?.[0] ||
        'Failed to create employee.';
      setMessage({ type: 'error', text: msg });
    }
  };

  const handleUpdate = async (data) => {
    if (!selected?.id) return;
    try {
      const res = await employeeApi.update(selected.id, data);
      setMessage({ type: 'success', text: 'Employee updated successfully.' });
      setEmployees((prev) =>
        prev.map((e) => (e.id === selected.id ? res.data : e))
      );
      closeDrawer();
      fetchEmployees();
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        Object.values(err?.response?.data || {})[0]?.[0] ||
        'Failed to update employee.';
      setMessage({ type: 'error', text: msg });
    }
  };

  const confirmDelete = (id) => {
    setDeleteTargetId(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return;
    try {
      await employeeApi.delete(deleteTargetId);
      setMessage({ type: 'success', text: 'Employee deleted successfully.' });
      setEmployees((prev) => prev.filter((e) => e.id !== deleteTargetId));
      if (selected?.id === deleteTargetId) setSelected(null);
      setDeleteDialogOpen(false);
      setDeleteTargetId(null);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err?.response?.data?.detail || 'Failed to delete employee.',
      });
      setDeleteDialogOpen(false);
      setDeleteTargetId(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setDeleteTargetId(null);
  };

  return (
    <Box
      sx={{
        bgcolor: 'background.default',
        py: 4,
      }}
    >
      <Paper
        sx={{
          maxWidth: 1100,
          mx: 'auto',
          p: { xs: 2, sm: 3 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="h5">Employees</Typography>
          <Button variant="contained" color="primary" onClick={openCreateDrawer}>
            Add Employee
          </Button>
        </Box>

        {message && (
          <Alert
            severity={message.type}
            onClose={() => setMessage(null)}
            sx={{ mb: 3 }}
          >
            {message.text}
          </Alert>
        )}

        <EmployeeTable
          employees={employees}
          onEdit={openEditDrawer}
          onDelete={confirmDelete}
        />

        {/* Offcanvas Drawer for Create / Edit */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={closeDrawer}
          sx={{
            '& .MuiDrawer-paper': {
              width: { xs: '90%', sm: 420 },
              bgcolor: 'background.default',
            },
          }}
        >
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {drawerMode === 'create' ? 'Add Employee' : 'Edit Employee'}
            </Typography>
            <EmployeeForm
              employee={drawerMode === 'edit' ? selected : null}
              onSubmit={drawerMode === 'create' ? handleCreate : handleUpdate}
              onCancel={closeDrawer}
              isEditing={drawerMode === 'edit'}
            />
          </Box>
        </Drawer>

        {/* Delete Confirmation Modal */}
        <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
          <DialogTitle sx={{ color: 'primary.main', fontWeight: 700 }}>
            Delete Employee
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this employee? This action cannot
              be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={handleDeleteCancel} color="inherit">
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              color="error"
              variant="contained"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
}

export default EmployeesPage;