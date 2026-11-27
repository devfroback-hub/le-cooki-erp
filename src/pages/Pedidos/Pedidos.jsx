import { useState } from "react";
import "./Pedidos.css";
function Pedidos() {
    const [formularioAberto, setFormularioAberto] = useState(false);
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
                    <div className= "campo-formulario">
                    <label>Tipo de Cliente</label>
                    
                    <select>
                        <option value="">Selecione </option>
                        <option value="cliente-final">Cliente Final</option>
                        <option value="revendedor">Revendedor</option>
                    </select>
                    </div>
                </div>
            )}
        </div>
    );
}
export default Pedidos;