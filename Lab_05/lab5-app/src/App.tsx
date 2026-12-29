import Koszyk from './components/koszyk/Koszyk';
import NowyKoszyk from './components/koszyk/NowyKoszyk';
import Licznik from './components/liczniki/Licznik';
import NowyLicznik from './components/liczniki/NowyLicznik';
import Formularz from './components/formularze/Formularz';
import Haslo from './components/formularze/Haslo';
import Logowanie from './components/formularze/Logowanie';
import Ternary from './components/inne/Ternary';
import Aktualizacja from './components/inne/Aktualizacja';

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
        <hr />
        <Formularz />
        <hr />
        <Haslo />
        <hr />
        <Logowanie />
        <hr />
        <Ternary />
        <hr />
        <Aktualizacja />
      </div>
  );
}

export default App;