import React, { createContext, useContext } from 'react';

export interface UsersPermissionsContextValue {
  modifiedData: Record<string, any>;
  initialData: Record<string, any>;
  listPermissions: Record<string, any>;
  routes: Record<string, any>;
  selected: {
    name: string;
    actions: any[];
    type: string;
  };
}

const UsersPermissionsContext = createContext<UsersPermissionsContextValue>({
  modifiedData: {},
  initialData: {},
  listPermissions: {},
  routes: {},
  selected: {
    name: '',
    actions: [],
    type: 'create',
  },
});

interface UsersPermissionsProviderProps {
  children: React.ReactNode;
  value: UsersPermissionsContextValue;
}

const UsersPermissionsProvider = ({ children, value }: UsersPermissionsProviderProps) => {
  return (
    <UsersPermissionsContext.Provider value={value}>{children}</UsersPermissionsContext.Provider>
  );
};

const useUsersPermissions = () => useContext(UsersPermissionsContext);

export { UsersPermissionsContext, UsersPermissionsProvider, useUsersPermissions };
