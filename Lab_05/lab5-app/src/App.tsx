import Koszyk from './components/koszyk/Koszyk';
import NowyKoszyk from './components/koszyk/NowyKoszyk';
import Licznik from './components/liczniki/Licznik';
import NowyLicznik from './components/liczniki/NowyLicznik';

function App() {
  return (
      <div style={{ padding: '20px' }}>
        <h1>Lab 5 - React</h1>
        <hr />
        <Koszyk />
        <hr />
        <NowyKoszyk />
        <hr />
        <Licznik />
        <hr />
        <NowyLicznik />
      </div>
  );
}

export default App;