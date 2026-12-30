# TruckPag BackOffice — Estrutura Organizada (v110)

Esta organização separa código, estilos, dados de referência e documentação sem perder nenhuma regra, dado histórico ou funcionalidade do pacote original (`TruckPag_v110_Atualizado-v3.zip`).

## Estrutura de Pastas

- `backend/Codigo_v110_AppsScript.gs` — Backend Google Apps Script (webhooks `doGet`/`doPost`, leitura Gmail, templates de e-mail, tradução de pareceres, `LockService` e rotinas de higienização).
- `frontend/index.html` — Estrutura HTML limpa (sem CSS/JS inline monolíticos).
- `frontend/assets/css/backoffice.css` — Folha de estilos consolidada extraída do HTML original.
- `frontend/assets/js/backoffice.js` — Lógica do painel, fila local, sincronização e wizard de demandas.
- `data/schemas/demandas_schema_v110.json` — Contrato de colunas (`HEADERS`) e mapa de parceiros para engenharia de dados.
- `docs/HANDOFF_TI_SECINFO.md` — Guia de implantação, riscos, escopos e checklist para T.I e Segurança da Informação.

## Implantação Rápida

1. **Google Apps Script:** copie `backend/Codigo_v110_AppsScript.gs` para o projeto vinculado à planilha, salve e gere uma nova versão em **Implantar > Gerenciar implantações**.
2. **Frontend:** publique `frontend/` mantendo os caminhos relativos `assets/css/backoffice.css` e `assets/js/backoffice.js` (ou use o `index.html` monolítico original se hospedar em ambiente de arquivo único).
