import { useContext, useRef, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import Basic from './components/basic';
import Menu_icon from './svg/menu_icon';
import { CalcContext } from './context/context';
import Scientific from './components/scientific';
import Prgrmmer from './components/prgmmer';

function App() {
  return (
    <div>
      <section className="main">
        <Menu />
        <RenderCalc />
      </section>
      <div>
        <div className="dev-info">Designed and coded by</div>
        <div className="dev-info">Sujan Raj Shrestha</div>
      </div>
    </div>
  );
}

const RenderCalc = () => {
  const { menu } = useContext(CalcContext);

  if (menu === 'St') return <Basic />;
  else if (menu === 'Pg') return <Prgrmmer />;
  else return <Scientific />;
};

function Menu() {
  const { menu, changeMenu } = useContext(CalcContext);
  const [showMenu, setShowMenu] = useState(false);

  const menuClick = () => {
    console.log('showMenu: ', showMenu);
    setShowMenu((prev) => !prev);
  };

  const onMenuChange = (menu_item) => {
    changeMenu(menu_item);
    setShowMenu((prev) => !prev);
  };

  return (
    <div className="menu_bar">
      <div className="menu-row">
        <div className="div-icon" onClick={menuClick}>
          <Menu_icon />
        </div>
        <label>
          {menu === 'St'
            ? 'Standard'
            : menu === 'Pg'
              ? 'Programmer'
              : 'Scientific'}
        </label>
      </div>
      {showMenu ? (
        <div className="menu_panel">
          <div className="menu_option" onClick={() => onMenuChange('St')}>
            Standard
          </div>
          <div className="menu_option" onClick={() => onMenuChange('Sc')}>
            Scientific
          </div>
          <div className="menu_option" onClick={() => onMenuChange('Pg')}>
            Programmer
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
