import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Criar() {
    const navigate = useNavigate();

    const [value, setValues] = useState({
        titulo: "",
        descricao: "",
        data: "",
        hora: ""
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        axios.post("http://localhost:3001/criar", values)
            .then((response) => {
                navigate("/");
            })
            .catch((error) => console.error("Erro ao criar tarefa", error));
    };

    return (
        <div className="criar-container">
            <h1>Criar Tarefa</h1>

            <form className="w-50" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Título</label>
                    <input
                        type="text"
                        className="form-control"
                        onChange={(event) => setValues({ ...values, titulo: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Descrição</label>
                    <input
                        type="text"
                        className="form-control"
                        onChange={(event) => setValues({ ...values, descricao: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Data</label>
                    <input
                        type="date"
                        className="form-control"
                        onChange={(event) => setValues({ ...values, data: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Hora</label>
                    <input
                        type="time"
                        className="form-control"
                        onChange={(event) => setValues({ ...values, hora: event.target.value })}
                    />
                </div>

                <button type="submit" className="btn btn-primary">Criar</button>
                <Link to="/" className="btn btn-secondary ms-2">Cancelar</Link>
            </form>
        </div>
    );
}

export default Criar;