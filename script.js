/* Modern Dashboard Styling */
:root {
  --primary: #4f46e5;
  --primary-hover: #4338ca;
  --bg-color: #f8fafc;
  --card-bg: #ffffff;
  --text-main: #1e293b;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --radius: 12px;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-main);
  margin: 0;
  padding: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* Container Card (Wrap your table and buttons in a div with class="card") */
.card {
  background: var(--card-bg);
  width: 100%;
  max-width: 600px;
  border-radius: var(--radius);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

/* Table Design */
#attendanceTable {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

#attendanceTable th {
  background-color: #f1f5f9;
  color: var(--text-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
}

#attendanceTable td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.9rem;
}

#attendanceTable tbody tr:hover {
  background-color: #f8fafc;
}

#attendanceTable tbody tr:last-child td {
  border-bottom: none;
}

/* Checkboxes */
.att-checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--primary);
  cursor: pointer;
}

/* Action Buttons */
button {
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

#saveBtn {
  background-color: var(--primary);
  color: white;
  box-shadow: 0 2px 4px rgba(79, 70, 229, 0.2);
}

#saveBtn:hover {
  background-color: var(--primary-hover);
}

#exportBtn {
  background-color: white;
  color: var(--text-main);
  border-color: var(--border-color);
}

#exportBtn:hover {
  background-color: #f1f5f9;
}

#loadSample {
  background-color: #e0e7ff;
  color: var(--primary);
}

#loadSample:hover {
  background-color: #c7d2fe;
}

#clearBtn {
  background-color: transparent;
  color: #ef4444;
  border: none;
}

#clearBtn:hover {
  background-color: #fee2e2;
}

/* Button Container Layout Helpers */
.actions-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: #f8fafc;
  border-top: 1px solid var(--border-color);
}
