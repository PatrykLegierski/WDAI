import Koszyk from './components/koszyk/Koszyk';
import NowyKoszyk from './components/koszyk/NowyKoszyk';
import Licznik from './components/liczniki/Licznik';
import NowyLicznik from './components/liczniki/NowyLicznik';
import Formularz from './components/formularze/Formularz';
import Haslo from './components/formularze/Haslo';
import Logowanie from './components/formularze/Logowanie';
import Ternary from './components/inne/Ternary';
import Aktualizacja from './components/inne/Aktualizacja';
import Studenci from './components/studenci/Studenci';
import StudentManager from './components/studenci/StudentManager';
import LicznikEfekt from './components/efekty/Licznik';
import Tytul from './components/efekty/Tytul';
import Odliczanie from './components/efekty/Odliczanie';
import Komentarze from './components/produkty/Komentarze';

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
                <hr />
                <Studenci />
                <hr />
                <StudentManager />
                <hr />
                <LicznikEfekt />
                <hr />
                <Tytul />
                <hr />
                <Odliczanie />
                <hr />
                <Komentarze />
          </div>
      );
}

export default App;