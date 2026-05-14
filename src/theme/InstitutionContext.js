import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@crakup_institution';

const defaults = {
  name: 'CrakUp',
  colors: {
    primary: '#2563EB',
  },
};

const InstitutionContext = createContext();

export const InstitutionProvider = ({ children }) => {
  const [config, setConfig] = useState(defaults);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setConfig({ ...defaults, ...JSON.parse(saved) });
        }
      } catch (e) {
        console.warn('Could not load institution config', e);
      }
    };
    load();
  }, []);

  const updateConfig = async (updates) => {
    const next = { ...config, ...updates };
    setConfig(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn('Could not save institution config', e);
    }
  };

  return (
    <InstitutionContext.Provider value={{ config, updateConfig }}>
      {children}
    </InstitutionContext.Provider>
  );
};

export const useInstitution = () => {
  const ctx = useContext(InstitutionContext);
  if (!ctx) throw new Error('useInstitution must be used within InstitutionProvider');
  return ctx;
};
