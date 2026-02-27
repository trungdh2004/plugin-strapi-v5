import { useContext } from 'react';
import { MenuDataContext } from '../contexts/MenuDataContext';

export const useMenuData = () => useContext(MenuDataContext);

export default useMenuData;
