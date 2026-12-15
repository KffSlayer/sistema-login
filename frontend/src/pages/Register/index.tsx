import { useState } from "react";
import { Trash2 } from "lucide-react";
import "./style.css";

interface User {
    id: string;
    name: string;
    age: number;
    email: string;
}

function Register() {
    const [users, setUsers] = useState<User[]>([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");

    function handleRegister(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name || !email || !password || !age) {
            alert("Preencha todos os campos!");
            return;
        }

        const newUser: User = {
            id: crypto.randomUUID(),
            name: name,
            email: email,
            age: Number(age),
        };

        setUsers((prevUsers) => [...prevUsers, newUser]);

        setName("");
        setEmail("");
        setPassword("");
        setAge("");
    }

    function handleDelete(id: string) {
        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    }

    return (
        <div className="container">
            <form onSubmit={handleRegister}>
                <h1>Cadastro</h1>

                <input type="text" placeholder="Nome" value={name} onChange={(event) => setName(event.target.value)} />

                <input type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />

                <input type="password" placeholder="Senha" value={password} onChange={(event) => setPassword(event.target.value)} />

                <input type="number" placeholder="Idade" value={age} onChange={(event) => setAge(event.target.value)} />

                <button type="submit">Cadastrar</button>
            </form>

            <div className="users-list">
                {users.map((user) => (
                    <div key={user.id} className="user-card">
                        <div>
                            <p>Nome: {user.name}</p>
                            <p>Email: {user.email}</p>
                            <p>Idade: {user.age}</p>
                        </div>

                        <button type="button" className="delete-button" onClick={() => handleDelete(user.id)}>
                            <Trash2 size={22} strokeWidth={1.8} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Register;
