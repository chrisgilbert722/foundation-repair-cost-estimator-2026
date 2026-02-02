import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateFoundationCost } from './logic/foundationCalculations';
import type { FoundationInput } from './logic/foundationCalculations';

function App() {
  const [values, setValues] = useState<FoundationInput>({
    issueType: 'major-cracks',
    foundationType: 'basement',
    repairMethod: 'crack-sealing',
    homeSize: 'medium',
    locationIndex: 'average',
    engineerReport: false,
    emergencyDamage: false
  });

  const handleChange = (field: keyof FoundationInput, value: string | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateFoundationCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} repairMethod={values.repairMethod} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
