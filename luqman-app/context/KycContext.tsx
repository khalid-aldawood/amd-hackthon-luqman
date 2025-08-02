import { createContext, useContext, useState, ReactNode } from 'react';

export interface KycData {
  fullName?: string;
  dob?: string;
  maritalStatus?: string;
  dependents?: string;
  income?: string;
  expenses?: string;
  shortGoals?: string[];
  longGoals?: string[];
  riskLevel?: string;
  literacyLevel?: string;
}

interface KycContextType {
  kyc: KycData;
  update: (data: Partial<KycData>) => void;
  reset: () => void;
}

const KycContext = createContext<KycContextType | null>(null);

export function useKyc() {
  const ctx = useContext(KycContext);
  if (!ctx) throw new Error('useKyc must be used within KycProvider');
  return ctx;
}

export function KycProvider({ children }: { children: ReactNode }) {
  const [kyc, setKyc] = useState<KycData>({});

  const update = (data: Partial<KycData>) => {
    setKyc(prev => ({ ...prev, ...data }));
  };

  const reset = () => setKyc({});

  return (
    <KycContext.Provider value={{ kyc, update, reset }}>
      {children}
    </KycContext.Provider>
  );
}
