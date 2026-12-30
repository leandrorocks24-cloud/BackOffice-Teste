# Handoff Técnico — T.I e Segurança da Informação (v110)

## Inventário de Superfície e Escopos
- **Planilha (`SpreadsheetApp`):** abas `Demandas`, `Excluidos` e backups diários (`Backup_YYYY-MM-DD`).
- **E-mail (`GmailApp` / `MailApp`):** envio de aberturas, respostas na thread, anexos e leitura periódica (`instalarGatilhoLeitura1Minuto`).
- **Drive (`DriveApp`):** armazenamento de anexos VPO na pasta `TruckPag_VPO_Anexos`.
- **Concorrência:** `LockService.getScriptLock()` em `doPost`, `doGet` (ações) e `processarLeituraRespostasIsencao`.

## Pontos de Atenção para SecInfo
1. **Autenticação e Autorização:** `API_KEY` inicia vazia e rotas de ação via `doGet` exigem endurecimento (token/HMAC ou restrição de acesso corporativo).
2. **Modo de Teste:** `TEST_MODE` está ativo por padrão para simulação; validar e desativar antes do corte definitivo de produção.
3. **Compartilhamento de Anexos:** revisar política de acesso em `saveVpoAttachmentToDriveGs` antes de habilitar em produção.
4. **Auditoria & Retenção:** recomenda-se adicionar aba `Auditoria` (append-only) e política de retenção/expiração para anexos e logs.
