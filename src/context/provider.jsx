import { useState } from 'react';
import { CalcContext } from './context';

export default function Provider({ children }) {
  const [menu, setMenu] = useState('St');
  const changeMenu = (menu) => {
    setMenu(menu);
  };
  return (
    <CalcContext.Provider value={{ menu, changeMenu }}>
      {children}
    </CalcContext.Provider>
  );
}
