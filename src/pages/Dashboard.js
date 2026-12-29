import React from 'react';

const stats = [
    { label: 'Users', value: 120 },
    { label: 'Orders', value: 45 },
    { label: 'Revenue', value: '$12,340' },
];

function Dashboard() {
    return (
        <div>
            <h2>Dashboard</h2>
            <ul>
                {stats.map((s) => (
                    <li key={s.label}>{s.label}: {s.value}</li>
                ))}
            </ul>
        </div>
    );
}

export default Dashboard;
