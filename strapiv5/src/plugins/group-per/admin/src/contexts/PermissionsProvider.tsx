import React, { createContext, useContext } from 'react';

export interface PermissionsContextValue {
  listPermissions: Record<string, any>;
  routes: Record<string, any>;
  selected: {
    name: string;
    actions: any[];
    is_owner?: boolean;
    isSelect?: boolean;
    index?: number;
    documentId?: string;
  };
  onChangeSelect: (name: string, value: any) => void;
  onSelected: (data: any) => void;
  onResetSelected: () => void;
}

const PermissionsContext = createContext<PermissionsContextValue>({
  listPermissions: {},
  routes: {},
  selected: {
    name: '',
    actions: [],
  },
  onChangeSelect: () => {},
  onSelected: () => {},
  onResetSelected: () => {},
});

interface PermissionsProviderProps {
  children: React.ReactNode;
  value: PermissionsContextValue;
}

const PermissionsProvider = ({ children, value }: PermissionsProviderProps) => {
  return <PermissionsContext.Provider value={value}>{children}</PermissionsContext.Provider>;
};

const usePermissionsContext = () => useContext(PermissionsContext);

export { PermissionsContext, PermissionsProvider, usePermissionsContext };
