import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [tarefas, setTarefas] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3001/")
            .then((response) => {
                setTarefas(response.data);
            })
            .catch((error) => console.error("Erro ao buscar tarefas", error));
    }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3001/delete/${id}`)
            .then((response) => {
                setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
            })
            .catch((error) => console.error("Erro ao deletar tarefa", error));
    };

    return (
        <div className="home-container">
            <h1>Lista de Tarefas</h1>
            <table className="table">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Descrição</th>
                        <th>Data</th>
                        <th>Hora</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {tarefas.map((tarefa) => (
                        <tr key={tarefa.id}>
                            <td>{tarefa.titulo}</td>
                            <td>{tarefa.descricao}</td>
                            <td>{tarefa.data}</td>
                            <td>{tarefa.hora}</td>
                            <td>
                                <link className="btn btn-primary me-2" to={`/editar/${tarefa.id}`}>Editar</link>
                                <button className="btn btn-danger" onClick={() => handleDelete(tarefa.id)}>Deletar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Home;