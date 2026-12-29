import Koszyk from './components/koszyk/Koszyk';
import NowyKoszyk from './components/koszyk/NowyKoszyk';

function App() {
  return (
      <div style={{ padding: '20px' }}>
        <h1>Lab 5 - React</h1>
        <hr />
        <Koszyk />
        <hr />
        <NowyKoszyk />
      </div>
  );
}

export default App;