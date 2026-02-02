import React from 'react';
import type { FoundationResult } from '../logic/foundationCalculations';

interface BreakdownTableProps {
    result: FoundationResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const rows = [
        { label: 'Labor Costs', low: result.laborLow, high: result.laborHigh },
        { label: 'Materials', low: result.materialsLow, high: result.materialsHigh },
        { label: 'Engineering / Permits', low: result.engineeringLow, high: result.engineeringHigh }
    ];

    if (result.emergencyLow > 0) {
        rows.push({ label: 'Emergency Surcharge', low: result.emergencyLow, high: result.emergencyHigh });
    }

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>{row.label}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Total Estimated Cost</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};
