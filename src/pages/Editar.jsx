import axios from 'axios';
import React, {useEffect, useState } from 'react';
import {Link, useNavigate, useParams } from 'react-router-dom';

function Editar() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [values, setValues] = useState({
        titulo: "",
        descricao: "",
        data: "",
        hora: ""
    });

    useEffect(() => {
        axios.get(`http://localhost:3001/tarefa/${id}`)
            .then((response) => {
                setValues(response.data);
            })
            .catch((error) => console.error("Erro ao buscar tarefa", error));
    }, [id]);

    const handleSubmit = (event) => {
        event.preventDefault();

        axios.put(`http://localhost:3001/editar/${id}`, values)
            .then((response) => {
                navigate("/");
            })
            .catch((error) => console.error("Erro ao editar tarefa", error));
    };

    return (
        <div className="editar-container">
            <h1>Editar Tarefa</h1>

            <form className="w-50" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Título</label>
                    <input
                        type="text"
                        className="form-control"
                        value={values.titulo}
                        onChange={(event) => setValues({ ...values, titulo: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Descrição</label>
                    <input
                        type="text"
                        className="form-control"
                        value={values.descricao}
                        onChange={(event) => setValues({ ...values, descricao: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Data</label>
                    <input
                        type="date"
                        className="form-control"
                        value={values.data}
                        onChange={(event) => setValues({ ...values, data: event.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Hora</label>
                    <input
                        type="time"
                        className="form-control"
                        value={values.hora}
                        onChange={(event) => setValues({ ...values, hora: event.target.value })}
                    />
                </div>

                <button type="submit" className="btn btn-primary">Salvar</button>
                <Link className="btn btn-secondary ms-2" to="/">Cancelar</Link>
            </form>
        </div>
    );
}

export default Editar;