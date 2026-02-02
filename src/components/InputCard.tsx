import React from 'react';
import type { FoundationInput } from '../logic/foundationCalculations';

interface InputCardProps {
    values: FoundationInput;
    onChange: (field: keyof FoundationInput, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="issueType">Foundation Issue Type</label>
                    <select
                        id="issueType"
                        value={values.issueType}
                        onChange={(e) => onChange('issueType', e.target.value)}
                    >
                        <option value="minor-cracks">Minor Cracks</option>
                        <option value="major-cracks">Major Cracks</option>
                        <option value="settling">Settling / Sinking</option>
                        <option value="bowed-walls">Bowed Walls</option>
                        <option value="water-damage">Water Damage</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="foundationType">Foundation Type</label>
                    <select
                        id="foundationType"
                        value={values.foundationType}
                        onChange={(e) => onChange('foundationType', e.target.value)}
                    >
                        <option value="slab">Slab</option>
                        <option value="crawl-space">Crawl Space</option>
                        <option value="basement">Basement</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="repairMethod">Repair Method</label>
                    <select
                        id="repairMethod"
                        value={values.repairMethod}
                        onChange={(e) => onChange('repairMethod', e.target.value)}
                    >
                        <option value="crack-sealing">Crack Sealing</option>
                        <option value="piering">Piering / Underpinning</option>
                        <option value="wall-anchors">Wall Anchors</option>
                        <option value="carbon-fiber">Carbon Fiber Reinforcement</option>
                        <option value="waterproofing">Waterproofing Only</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="homeSize">Home Size</label>
                    <select
                        id="homeSize"
                        value={values.homeSize}
                        onChange={(e) => onChange('homeSize', e.target.value)}
                    >
                        <option value="small">Small (&lt;1,500 sq ft)</option>
                        <option value="medium">Medium (1,500–2,500 sq ft)</option>
                        <option value="large">Large (2,500+ sq ft)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="locationIndex">Location Cost Index</label>
                    <select
                        id="locationIndex"
                        value={values.locationIndex}
                        onChange={(e) => onChange('locationIndex', e.target.value)}
                    >
                        <option value="low">Low Cost Area</option>
                        <option value="average">Average Cost Area</option>
                        <option value="high">High Cost Area</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="engineerReport"
                        checked={values.engineerReport}
                        onChange={(e) => onChange('engineerReport', e.target.checked)}
                    />
                    <label htmlFor="engineerReport">Structural Engineer Report Required</label>
                </div>

                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="emergencyDamage"
                        checked={values.emergencyDamage}
                        onChange={(e) => onChange('emergencyDamage', e.target.checked)}
                    />
                    <label htmlFor="emergencyDamage">Emergency / Active Damage</label>
                </div>
            </div>
        </div>
    );
};
