# TruckPag BackOffice — V43

Painel operacional e de B.I. de SLA para gestão de demandas pós-atendimento do BackOffice TruckPag, integrado ao Google Sheets via Google Apps Script (`doGet` / `doPost`).

## Funcionalidades (V43)
- **Fila Operacional:** separação por parceiro/setor (MoveMais, T.I, Financeiro e Outros), com ordenação por antiguidade e filtros avançados.
- **Régua Semafórica de SLA:** barra de progresso dinâmica em cada card aberto conforme o consumo do prazo (Verde `<65%`, Amarelo `65%–94%`, Vermelho `≥95%`).
- **Protocolo IP (`ipProtocol`):** campo de identificação única do cliente na abertura, edição, card e drawer lateral.
- **E-mail Opcional de Conclusão (`clientEmail`):** disparo automático via `MailApp` ao finalizar a demanda, com parecer final limpo (`resolutionMessage`) e trava contra reenvio duplicado.
- **Mensagem Padronizada Pós-Abertura:** modal automático após planilhar nova demanda com texto pronto para envio ao cliente.
- **Registros, Visão & Projeção:** histórico auditável com ordenação por coluna, separação entre Parceiros Externos vs. Setores Internos e exportação em CSV/JSON.
- **Temas:** Dark Mode, Tema Claro (padrão Portal Gestão) e Tema Sazonal de Natal.

## Arquitetura
- **Frontend:** `index.html` único (HTML + CSS + JS embutidos), hospedado no GitHub Pages.
- **Backend / Banco de dados:** Google Sheets (`Demandas` e `Excluidos`) + Google Apps Script Web App.

## Colunas da aba `Demandas`
`id`, `mes`, `operator`, `product`, `client`, `contact`, `solicitacao`, `terceiro`, `bitrixLink`, `dafRede`, `dafMunicipio`, `status`, `startDate`, `endDate`, `durationDays`, `returnDate`, `isAutoReturn`, `description`, `updatedAt`, `ipProtocol`, `clientEmail`, `waitingClient`, `lastNoteAt`, `resolutionMessage`
