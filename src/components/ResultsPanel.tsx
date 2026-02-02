import React from 'react';
import type { FoundationResult } from '../logic/foundationCalculations';

interface ResultsPanelProps {
    result: FoundationResult;
    repairMethod: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getMethodLabel = (method: string): string => {
    const labels: Record<string, string> = {
        'crack-sealing': 'Crack Sealing',
        'piering': 'Piering / Underpinning',
        'wall-anchors': 'Wall Anchors',
        'carbon-fiber': 'Carbon Fiber Reinforcement',
        'waterproofing': 'Waterproofing'
    };
    return labels[method] || method;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, repairMethod }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Foundation Repair Cost ({getMethodLabel(repairMethod)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Typical timeframe: {result.timeframeDays}
                </p>
            </div>
        </div>
    );
};
