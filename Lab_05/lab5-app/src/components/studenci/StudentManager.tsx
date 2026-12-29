import { useState } from 'react';
import type { Student } from './Studenci';
import Dodawanie from './Dodawanie';

function StudentManager() {
    const [students, setStudents] = useState<Student[]>([
        { imie: 'Jan', nazwisko: 'Kowalski', rocznik: 2003 },
        { imie: 'Anna', nazwisko: 'Nowak', rocznik: 2004 },
        { imie: 'Piotr', nazwisko: 'Zieliński', rocznik: 2002 }
    ]);

    const dodajStudenta = (nowyStudent: Student) => {
        setStudents((prev) => [...prev, nowyStudent]);
    };

    return (
        <div>
            <h3>Student Manager (Zadanie 5.2)</h3>
            <table border={1} cellPadding={6}>
                <thead>
                <tr>
                    <th>Imię</th>
                    <th>Nazwisko</th>
                    <th>Rocznik</th>
                </tr>
                </thead>
                <tbody>
                {students.map((student, index) => (
                    <tr key={index}>
                        <td>{student.imie}</td>
                        <td>{student.nazwisko}</td>
                        <td>{student.rocznik}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            <Dodawanie dodajStudenta={dodajStudenta} />
        </div>
    );
}

export default StudentManager;