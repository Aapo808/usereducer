import { useReducer } from 'react';
import './App.css';
import Näyttö from './Näyttö';

const reducer = (state, action) => {
  switch (action.type) {
    case 'KASVATA':
      return { laskuri: state.laskuri + 1 };
    case 'VAHENNÄ':
      return { laskuri: state.laskuri - 1 };
    case 'NOLLAA':
      return { laskuri: 0 };
    default:
      throw new Error('Tuntematon toiminto');
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, { laskuri: 0 });

  return (
    <>
      <h1>UseReducer Laskuri</h1>
      <div className="card">
        <Näyttö arvo={state.laskuri} />
        <button onClick={() => dispatch({ type: 'KASVATA' })}>KASVATA (+)</button>
        <button onClick={() => dispatch({ type: 'VAHENNÄ' })}>VÄHENNÄ (-)</button>
        <button onClick={() => dispatch({ type: 'NOLLAA' })}>NOLLAA (0)</button>
      </div>
    </>
  );
}

export default App;
