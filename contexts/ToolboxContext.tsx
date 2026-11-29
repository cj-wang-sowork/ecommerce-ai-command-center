import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ToolboxContextType {
  isToolboxOpen: boolean;
  openToolbox: () => void;
  closeToolbox: () => void;
  toggleToolbox: () => void;
}

const ToolboxContext = createContext<ToolboxContextType | undefined>(undefined);

export const ToolboxProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isToolboxOpen, setIsToolboxOpen] = useState(false);

  const openToolbox = () => setIsToolboxOpen(true);
  const closeToolbox = () => setIsToolboxOpen(false);
  const toggleToolbox = () => setIsToolboxOpen(prev => !prev);

  return (
    <ToolboxContext.Provider value={{ isToolboxOpen, openToolbox, closeToolbox, toggleToolbox }}>
      {children}
    </ToolboxContext.Provider>
  );
};

export const useToolbox = () => {
  const context = useContext(ToolboxContext);
  if (!context) {
    throw new Error('useToolbox must be used within a ToolboxProvider');
  }
  return context;
};