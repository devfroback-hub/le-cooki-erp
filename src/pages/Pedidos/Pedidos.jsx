import { useState } from "react";
import "./Pedidos.css";
function Pedidos() {
    const [formularioAberto, setFormularioAberto] = useState(false);
    const [tipoCliente, setTipoCliente] = useState("");
    const [cliente, setCliente] = useState("");
    return (
        <div className="pedidos-page">
            <div className="pedidos-header">
                <div>
                    <h1>Pedidos</h1>
                </div>

                <button className="novo-pedido-button" onClick={() => setFormularioAberto(true)}>
                    Novo Pedido
                </button>
            </div>
            {formularioAberto && (
                <div className="formulario-pedido">
                    <h2>Novo Pedido</h2>
                    <div className="campo-formulario">
                        <label>Tipo de Cliente</label>

                        <select
                            value={tipoCliente}
                            onChange={(e) => {
                                setTipoCliente(e.target.value);
                                setCliente("");
                            }}
                        >
                            <option value="">Selecione </option>
                            <option value="cliente-final">Cliente Final</option>
                            <option value="revendedor">Revendedor</option>
                        </select>

                    </div>
                    <div className="campo-formulario">
                        <label>Cliente</label>

                        <select
                            disabled={!tipoCliente} //Bloqueia o campo enquanto o tipo não for escolhido
                            value={cliente} //Vincula o campo ao estado do cliente
                            onChange={(e) => setCliente(e.target.value)} //onChange = Detecta uma mudança na seleção, e.target.value = Captura o valor da opção escolhida
                        >
                            <option value="">Selecione o cliente</option>

                            {tipoCliente === "cliente-final" && (
                                <option value="1">Cliente Teste</option>
                            )}

                            {tipoCliente === "revendedor" && (
                                <option value="2">Revendedor Teste</option>
                            )}

                        </select>
                    </div>
                </div>
            )}
        </div>
    );
}
export default Pedidos;