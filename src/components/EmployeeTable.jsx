// src/components/EmployeeTable.js
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Paper,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 3,
        border: 'none',
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell align="center" sx={{ fontWeight: 700, color: 'primary.main' }}>
              S No
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700, color: 'primary.main' }}>
              Name
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700, color: 'primary.main' }}>
              Email
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700, color: 'primary.main' }}>
              Salary
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700, color: 'primary.main' }}>
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
  {employees.map((row, index) => {
    const salaryNum =
      typeof row.salary === 'string'
        ? parseFloat(row.salary)
        : Number(row.salary);

    return (
      <TableRow
        key={row.id}
        hover
        sx={{
          '&:hover': {
            backgroundColor: 'background.default',
          },
        }}
      >
        <TableCell align="center">
          {index + 1}
        </TableCell>

        <TableCell align="center">{row.name}</TableCell>

        <TableCell align="center">{row.email}</TableCell>

        <TableCell align="center">
          ₹{salaryNum.toFixed(2)}
        </TableCell>

        <TableCell align="center">
          <Box
            sx={{
              display: 'flex',
              gap: 0.5,
              justifyContent: 'center',
            }}
          >
            <Button
              size="small"
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => onEdit(row)}
              sx={{
                borderColor: 'primary.main',
                color: 'primary.main',
                '&:hover': {
                  borderColor: 'primary.light',
                  backgroundColor: 'primary.main',
                  color: '#FFFFFF',
                },
              }}
            >
              Edit
            </Button>

            <Button
              size="small"
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => onDelete(row.id)}
            >
              Delete
            </Button>
          </Box>
        </TableCell>
      </TableRow>
    );
  })}
</TableBody>
      </Table>
    </TableContainer>
  );
}

export default EmployeeTable;