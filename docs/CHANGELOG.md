# Histórico de Desenvolvimento — Le Cookí ERP

Este documento registra as funcionalidades, melhorias
e correções realizadas no sistema de gestão Le Cookí.

## 06/12/2026 — Módulo de Pedidos

### Funcionalidades implementadas

- Abertura do formulário de novo pedido.
- Seleção do tipo de cliente.
- Classificação entre Cliente Final e Revendedor.
- Bloqueio do campo Cliente até a seleção do tipo.
- Filtragem dos clientes conforme sua classificação.
- Armazenamento do cliente selecionado.
- Limpeza automática do cliente ao alterar seu tipo.

### Melhorias realizadas

- Estilização do formulário de pedidos.
- Organização dos campos de seleção.
- Correção de erros de sintaxe.
- Testes de funcionamento no navegador.

### Tecnologias e conceitos utilizados

- React
- JavaScript
- CSS
- useState
- onChange
- Renderização condicional

### Status

- Funcionalidades implementadas e testadas.
- Clientes fictícios para testes.
- Integração com banco de dados pendente.

### Próximas etapas

- Seleção de produtos.
- Definição da quantidade.
- Preço conforme o tipo de cliente.
- Cálculo automático do valor do pedido.
- Registro e armazenamento dos pedidos.
## 10/12/2026

### Funcionalidades desenvolvidas
- Inclusão do campo Produto no formulário de pedidos.
- Inclusão de produtos fictícios para testes.
- Inclusão do campo Quantidade.

### Decisões de planejamento
- Reorganizar o formulário utilizando CSS Grid.
- Melhorar a experiência do usuário (UX).
- Organizar clientes por categoria.
- Desenvolver uma calculadora de precificação.
- Estudar integrações com iFood, 99Food e Goomer.

### Próxima etapa
- Reestruturação visual do formulário de pedidos.
- Validação dos campos Produto e Quantidade.
- Implementação dos preços e cálculos automáticos.