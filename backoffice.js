// --- Script: v35InlineApp ---
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyB7C8vzv6umgu5p9f8NxsGE8I5E1RIq2zS4MxIr8rGdsSbXJ4ofh29oSftVaCWaHswaQ/exec";
    const API_KEY = ""; // Opcional: preencha igual ao Código.gs se ativar chave de segurança
    const STORAGE_KEY = "truckpag_demandas_persistent_v44";
    const TOMBSTONE_KEY = "truckpag_deleted_tombstones_v44";
    const PENDING_KEY = "truckpag_pending_mutations_v44";
    const OPERATOR_KEY = "truckpag_active_operator_v44";
    const TEAM_LIST_KEY = "truckpag_team_list_v44";

    var DAF_CASA_MUNICIPALES = {
      "DAF ALIS": ["AGUA BOA/MT", "CUIABA/MT", "RONDONOPOLIS/MT", "SINOP/MT"],
      "DAF AVANTY": ["BENEVIDES/PA", "MARABA/PA", "PARAGOMINAS/PA"],
      "DAF BARIGUI": ["CASCAVEL/PR", "CONCORDIA/SC", "CORDILHEIRA ALTA/SC", "ITAJAI/SC", "SAO JOSE DOS PINHAIS/PR", "TUBARAO/SC"],
      "DAF CAIOBA TRUCKS": ["CAMPO GRANDE/MS", "CHAPADAO DO SUL/MS", "DOURADOS/MS", "TRES LAGOAS/MS"],
      "DAF CAMINHO": ["ARACATUBA/SP", "ARARAQUARA/SP", "PONTA GROSSA/PR", "RIBEIRAO PRETO/SP", "SAO JOSE DO RIO PRETO/SP"],
      "DAF DU GREGORIO": ["BRASILIA/DF", "COLINAS DO TOCANTINS/TO", "ESTREITO/MA", "LUIS EDUARDO MAGALHAES/BA", "LUZIANIA/GO", "PARAISO DO TOCANTINS/TO", "SAO LUIS/MA", "VALPARAISO DE GOIAS/GO"],
      "DAF ELDORADO": ["CAXIAS DO SUL/RS", "ELDORADO DO SUL/RS", "ESTRELA/RS", "IJUI/RS", "PASSO FUNDO/RS", "PELOTAS/RS", "PORTAO/RS", "TRES CACHOEIRAS/RS"],
      "DAF FORNECEDORA": ["BOM JESUS/PI", "CAMPINA GRANDE/PB", "ITAITINGA/CE", "MOSSORO/RN", "SAO JOSE DE MIPIBU/RN", "TERESINA/PI", "TIANGUA/CE"],
      "DAF MACPONTA": ["BOITUVA/SP", "MARIALVA/PR", "PALMITAL/SP", "PONTA GROSSA/PR", "SAO MANUEL/SP", "SUMARE/SP"],
      "DAF NISSEY": ["CANDEIAS DO JAMARI/RO", "MANAUS/AM", "RIO BRANCO/AC", "VILHENA/RO"],
      "DAF NOVA": ["JABOATAO DOS GUARARAPES/PE", "MACEIO/AL", "NOSSA SENHORA DO SOCORRO/SE", "PETROLINA/PE", "TACAIMBO/PE"],
      "DAF SANCAR PONTUAL": ["CAMPANHA/MG", "DIVINOPOLIS/MG", "DUQUE DE CAXIAS/RJ", "MURIAE/MG"],
      "DAF SOMAFERTIL": ["APARECIDA DE GOIANIA/GO", "PATOS DE MINAS/MG", "RIO VERDE/GO", "UBERLANDIA/MG"],
      "DAF VIA TRUCKS": ["CONTAGEM/MG", "CUBATAO/SP", "GOVERNADOR VALADARES/MG", "GUARULHOS/SP", "MONTES CLAROS/MG", "SAO BERNARDO DO CAMPO/SP"],
      "DAF VITORIA": ["FEIRA DE SANTANA/BA", "SIMOES FILHO/BA", "VIANA/ES", "VITORIA DA CONQUISTA/BA"]
    };

    var COMPACT_HISTORICAL_DONE = [
      ["HIST-001","07-2026","Leandro","PEDÁGIO","MARES DO SUL","(48) 99903-4132","Erro de integração","T.I","30/07/2026 10:47","14/08/2026 16:20",15.2,"14/08/2026","Ausência de registro de VPO - Integração API MM."],
      ["HIST-003","07-2026","Leandro","PEDÁGIO","Rufatto","(45) 99107-8477","Contestação","MoveMais","03/07/2026 10:00","16/09/2026 08:00",74.9,"16/09/2026","Ausência de passagens - BEN7033. Contestação: protocolo 12443036327"],
      ["HIST-005","07-2026","Leandro","PEDÁGIO","Bennter Argamassas Canoas","51 8140-3005","Contestação","MoveMais","30/07/2026 14:30","19/08/2026 16:16",20.1,"19/08/2026","Contestação: Cobrança Indevida - IOT0C12"],
      ["HIST-011","08-2026","Leandro","MANUTENÇÃO","AUTO ELETRICA DO CHICO","(67) 98114-9090","Layout XML","T.I","06/08/2026 10:08","10/08/2026 14:07",4.2,"10/08/2026","Erro no XML"],
      ["HIST-012","08-2026","Leandro","ABASTECIMENTO","UNIDAO TRANSPORTES","(51) 93500-0138","Erro de integração","T.I","06/08/2026 16:33","10/08/2026 10:46",3.8,"10/08/2026","Erro de integração, não recebeu o relatório"],
      ["HIST-015","08-2026","Mirian","PEDÁGIO","QUERO-QUERO-CD05","(51) 99663-1487","Erro de integração","T.I","07/08/2026 17:24","11/09/2026 08:04",34.6,"11/09/2026","Tags canceladas com passagem ativa"],
      ["HIST-017","08-2026","Mirian","MANUTENÇÃO","DAF CAMINHO - SAO JOSE DO RIO PRETO","(19) 99891-3619","Layout XML","T.I","10/08/2026 15:55","12/08/2026 11:53",1.8,"12/08/2026","Chamado erro na importação da xml"],
      ["HIST-021","08-2026","Mirian","PEDÁGIO","Interports","(41) 99102-9403","Contestação","MoveMais","11/08/2026 00:00","25/08/2026 08:34",14.4,"25/08/2026","Eixos cobrados a mais de veiculo"],
      ["HIST-023","08-2026","Mirian","MANUTENÇÃO","Al transporte","(83) 99197-8795","Layout XML","T.I","12/08/2026 16:18","14/08/2026 10:20",1.8,"14/08/2026","Informativo de nf cancelada e acordo financeiro"],
      ["HIST-024","08-2026","Leandro","PEDÁGIO","Mares do Sul","(48) 99964-2662","Contestação","MoveMais","13/08/2026 09:26","31/08/2026 16:25",18.3,"31/08/2026","Contestação de passagem de pedágio"],
      ["HIST-025","08-2026","Leandro","PEDÁGIO","HN TRANSPORTES","(34) 99238-3911","Contestação","MoveMais","13/08/2026 10:32","19/08/2026 16:07",6.2,"19/08/2026","Contestação de passagem OVK2A45"],
      ["HIST-026","08-2026","Leandro","PEDÁGIO","Machado transportes","16 99185-7571","Erro de integração","T.I","13/08/2026 13:54","24/08/2026 09:11",10.8,"24/08/2026","Inconsistência no processo de ativação"],
      ["HIST-029","08-2026","Leandro","ABASTECIMENTO","Cavalheiro Log.","(65) 98135-1096","Erro de integração","T.I","13/08/2026 17:29","17/08/2026 09:14",3.7,"17/08/2026","E-mail/IP em supressão"],
      ["HIST-030","08-2026","Mirian","PEDÁGIO","ARDIGO TRANSPORTES","(41) 99968-5144","Erro de integração","T.I","17/08/2026 14:22","10/09/2026 08:14",23.7,"10/09/2026","Emissões de VPO sem registro dentro do gestão"],
      ["HIST-032","08-2026","Mirian","PEDÁGIO","EA TRANSPORTES E LOGISTICA","(15) 98137-3408","Contestação","MoveMais","18/08/2026 15:13","15/09/2026 11:23",27.8,"15/09/2026","Exclusão do contrato ativo"],
      ["HIST-034","08-2026","Mirian","MANUTENÇÃO","DAF CAMINHO","(16) 3040-9531","Layout XML","T.I","20/08/2026 17:06","15/09/2026 11:23",25.8,"15/09/2026","Validação do layout DAF CAMINHO"],
      ["HIST-036","08-2026","Mirian","MANUTENÇÃO","TLGA GRALHA AZUL","(41) 99746-9444","Layout XML","T.I","21/08/2026 09:17","02/09/2026 11:02",12.1,"02/09/2026","Lançamento da nf"],
      ["HIST-037","08-2026","Mirian","MANUTENÇÃO","Eldorado Caminhoes","(54) 99947-2440","Layout XML","T.I","21/08/2026 16:21","02/09/2026 11:01",11.8,"02/09/2026","Erro de xml importação dealer"],
      ["HIST-038","08-2026","Leandro","MANUTENÇÃO","DAF MACPONTA - SALTO GRANDE","(18) 99115-1753","Layout XML","T.I","24/08/2026 16:31","31/08/2026 16:26",7.0,"31/08/2026","Erro de XML Layout"],
      ["HIST-039","08-2026","Leandro","PEDÁGIO","Transportadora Mahle","(45) 99116-4124","Contestação","MoveMais","25/08/2026 09:17","25/08/2026 17:38",0.3,"25/08/2026","Passagens cobradas na concessionaria EPR"],
      ["HIST-040","08-2026","Mirian","PEDÁGIO","GLOBOAVES SAO PAULO","(45) 99810-0235","Contestação","MoveMais","25/08/2026 09:38","26/08/2026 15:32",1.2,"26/08/2026","Passagens registradas pelo site da EPR"],
      ["HIST-041","08-2026","Leandro","PEDÁGIO","MedLive","(51) 99649-7205","Contestação","MoveMais","25/08/2026 10:05","26/08/2026 13:13",1.1,"26/08/2026","Passagens cobradas na concessionaria EPR"],
      ["HIST-042","08-2026","Leandro","PEDÁGIO","Rio Pardo","(44) 99139-7500","Contestação","MoveMais","25/08/2026 10:48","25/08/2026 16:17",0.2,"25/08/2026","Passagens cobradas na concessionaria EPR"],
      ["HIST-043","08-2026","Mirian","MANUTENÇÃO","Gustavo Rodrigues - Lemar","(11) 98583-0330","Layout XML","T.I","25/08/2026 15:59","16/10/2026 14:01",51.9,"16/10/2026","Lançamento da nf NF 49652"],
      ["HIST-044","08-2026","Mirian","MANUTENÇÃO","DAF CAMINHO - RIBEIRAO PRETO","(14) 99749-7248","Layout XML","T.I","26/08/2026 16:13","10/09/2026 08:11",14.7,"10/09/2026","Erro de importação de xml"],
      ["HIST-045","08-2026","Mirian","ABASTECIMENTO","FIBRA FORTE COMERCIAL","(66) 99658-0541","Erro de integração","T.I","27/08/2026 14:54","01/09/2026 10:20",4.8,"01/09/2026","Estorno cliente pré pago"],
      ["HIST-046","08-2026","Leandro","PEDÁGIO","Breno","(45) 99949-0042","Contestação","MoveMais","28/08/2026 17:26","01/09/2026 10:20",3.7,"01/09/2026","Contestação pedágio"],
      ["HIST-047","08-2026","Leandro","PEDÁGIO","MEDLIVE","(51) 99649-7205","Contestação","MoveMais","31/08/2026 10:22","31/08/2026 16:29",0.3,"31/08/2026","Passagens cobradas na plataforma de pedágio"],
      ["HIST-050","09-2026","Leandro","ABASTECIMENTO","Menezes","(65) 99259-7532","Rastreamento cartão","Cadastro","31/08/2026 18:25","01/09/2026 11:43",0.7,"01/09/2026","Não recebimento do cartão"],
      ["HIST-051","09-2026","Leandro","PEDÁGIO","Breno interno","(45) 99949-0042","Contestação","MoveMais","01/09/2026 10:28","03/09/2026 10:25",2.0,"03/09/2026","Contestação eixos"],
      ["HIST-052","09-2026","Leandro","PEDÁGIO","JC Gruber","(47) 99621-7041","Contestação","MoveMais","01/09/2026 16:44","09/09/2026 18:38",8.1,"09/09/2026","Contestação eixos"],
      ["HIST-053","09-2026","Mirian","PEDÁGIO","MOINHO CONSOLATA","(45) 99970-2362","Contestação","MoveMais","02/09/2026 08:10","19/10/2026 00:00",46.7,"19/10/2026","Passagens com registro fora da tag"],
      ["HIST-054","09-2026","Mirian","PEDÁGIO","Interportes","(41) 99247-1885","Contestação","MoveMais","02/09/2026 08:37","09/09/2026 09:31",7.0,"09/09/2026","Contestação de passagem"],
      ["HIST-055","09-2026","Leandro","PEDÁGIO","Cristal Azul","(46) 99902-6031","Contestação","MoveMais","02/09/2026 09:08","22/09/2026 10:27",20.1,"22/09/2026","Passagens com registro fora da tag - UAX9J70"],
      ["HIST-058","09-2026","Leandro","PEDÁGIO","Rasador","(54) 99244-3338","Contestação","MoveMais","03/09/2026 10:49","09/09/2026 18:26",6.3,"09/09/2026","Passagens com registro fora da tag"],
      ["HIST-059","09-2026","Leandro","PEDÁGIO","Ludovico isenção","(49) 98834-6580","Isenção","Financeiro","04/09/2026 15:18","16/10/2026 14:04",41.9,"16/10/2026","Isenção de tarifas de mensalidade TOZZO"],
      ["HIST-060","09-2026","Leandro","PEDÁGIO","MOINHO CONSOLATA","(45) 99970-2362","Contestação","MoveMais","04/09/2026 15:23","08/09/2026 10:57",3.8,"08/09/2026","Cobrança em duplicidade JAK7H55"],
      ["HIST-061","09-2026","Leandro","MANUTENÇÃO","Macponta Jessica","(19) 99550-8805","Correção/Liberação de tela","T.I","04/09/2026 17:20","08/09/2026 10:58",3.7,"08/09/2026","Liberação de acesso GM DAF"],
      ["HIST-062","09-2026","Leandro","PEDÁGIO","Medlive","(51) 99649-7205","Contestação","MoveMais","08/09/2026 09:17","16/10/2026 14:04",38.2,"16/10/2026","Passagens com registro fora da tag JBI3A79"],
      ["HIST-063","09-2026","Leandro","PEDÁGIO","Mares do Sul","(48) 3198-8243","Contestação","MoveMais","08/09/2026 09:40","29/09/2026 16:21",21.3,"29/09/2026","Autuação, passagem com tag ativa SXX0C55"],
      ["HIST-065","09-2026","Leandro","PEDÁGIO","P & M","(51) 99960-1369","Contestação","MoveMais","08/09/2026 15:28","22/09/2026 17:06",14.1,"22/09/2026","Passagens com registro fora da tag TQY4B28"],
      ["HIST-066","09-2026","Leandro","PEDÁGIO","ReckLog","(54) 98428-7212","Contestação","MoveMais","08/09/2026 15:49","23/09/2026 10:40",14.8,"23/09/2026","Passagens com registro fora da tag IZG8H72"],
      ["HIST-067","09-2026","Leandro","PEDÁGIO","Plastytech","(45) 98840-8118","Contestação","MoveMais","09/09/2026 09:26","11/09/2026 09:40",2.0,"11/09/2026","Passagem com registro fora da TAG ANU7A14"],
      ["HIST-068","09-2026","Leandro","PEDÁGIO","Duas Marias","(45) 98840-8118","Contestação","MoveMais","09/09/2026 09:27","16/10/2026 14:04",37.2,"16/10/2026","Passagem com registro fora da TAG EQU7D43"],
      ["HIST-069","09-2026","Mirian","PEDÁGIO","Ouro negro","(48) 98813-6709","Contestação","MoveMais","10/09/2026 13:26","02/10/2026 08:08",21.8,"02/10/2026","Passagem com registro fora da tag RYC9E75"],
      ["HIST-071","09-2026","Leandro","PEDÁGIO","CRJ logistica","(45) 99113-9089","Contestação","MoveMais","10/09/2026 15:47","23/09/2026 10:46",12.8,"23/09/2026","Passagem com registro fora da TAG TAX1E67"],
      ["HIST-073","09-2026","Mirian","PEDÁGIO","Ouro negro","(48) 98813-6709","Contestação","MoveMais","11/09/2026 10:15","16/10/2026 14:15",35.2,"16/10/2026","Registro de passagens fora da tag"],
      ["HIST-074","09-2026","Leandro","PEDÁGIO","Interportes","(41) 98487-8345","Contestação","MoveMais","11/09/2026 15:02","15/09/2026 10:33",3.8,"15/09/2026","Contestação eixos TAP1A61"],
      ["HIST-076","09-2026","Mirian","PEDÁGIO","LOJAS QUERO-QUERO CD2","(51) 99608-4314","Erro de integração","T.I","14/09/2026 10:41","05/11/2026 10:06",52.0,"05/11/2026","Cobrança de pedágio com tag cancelada"],
      ["HIST-082","09-2026","Leandro","MANUTENÇÃO","Daf caminho","(17) 99673-2561","Layout XML","T.I","17/09/2026 16:58","21/09/2026 13:37",3.9,"21/09/2026","Cadastro gestores planilha"],
      ["HIST-083","09-2026","Mirian","PEDÁGIO","Vitor mahle","(42) 3122-3743","Contestação","MoveMais","21/09/2026 17:24","15/10/2026 16:03",23.9,"15/10/2026","Aguardando relação de passagens"],
      ["HIST-086","09-2026","Leandro","MANUTENÇÃO","DAF Barigui São jose dos Pinhais","(41) 3098-8010","Layout XML","T.I","22/09/2026 15:53","22/09/2026 16:38",0.1,"22/09/2026","Layout XML"],
      ["HIST-087","09-2026","Leandro","PEDÁGIO","Globoaves Julia","(41) 3098-8010","Erro de integração","T.I","22/09/2026 16:15","22/09/2026 16:43",0.1,"22/09/2026","Liberação de tela para gestor"],
      ["HIST-088","09-2026","Mirian","PEDÁGIO","KIELING MULTIMODAL","(51) 98442-2309","Contestação","MoveMais","23/09/2026 16:41","15/10/2026 16:03",22.0,"15/10/2026","Aguardando confirmação na SENATRAN"],
      ["HIST-089","09-2026","Mirian","MANUTENÇÃO","lima transportes","(85) 99171-4943","Layout XML","T.I","23/09/2026 17:13","16/10/2026 14:20",22.9,"16/10/2026","Aguardando lançamento da nfs no sistema"],
      ["HIST-091","09-2026","Mirian","ABASTECIMENTO","POSTO MARKET DUTRA - REDE GRAAL","(11) 97091-1872","Erro de integração","T.I","24/09/2026 15:17","25/09/2026 08:27",0.7,"25/09/2026","Tela com divergência no registro de transações"],
      ["HIST-097","09-2026","Leandro","PEDÁGIO","Medlive","(51) 99649-7205","Contestação","MoveMais","30/09/2026 15:31","15/10/2026 16:52",15.1,"15/10/2026","Passagem registrada na movemais e concessionaria"],
      ["HIST-098","10-2026","Mirian","PEDÁGIO","KIELING MULTIMODAL","(51) 98442-2309","Contestação","MoveMais","02/10/2026 09:19","16/10/2026 14:22",14.2,"16/10/2026","Chamado em aberto com a move mais"],
      ["HIST-101","10-2026","Mirian","MANUTENÇÃO","DAF NOVA Maceio","(81) 99867-2785","Layout XML","T.I","07/10/2026 13:57","15/10/2026 17:23",8.1,"15/10/2026","Criação de Layout da xml"],
      ["HIST-105","10-2026","Mirian","MANUTENÇÃO","Daf somafertil","(62) 99910-3293","Layout XML","T.I","15/10/2026 10:27","22/10/2026 10:04",7.0,"22/10/2026","Layout em produção para importação DealerNet"],
      ["HIST-106","10-2026","Mirian","MANUTENÇÃO","DAF DU GREGORIO","(62) 99801-1889","Layout XML","T.I","15/10/2026 11:49","15/10/2026 17:23",0.2,"15/10/2026","Erro layout de nfe"],
      ["HIST-114","10-2026","Isabelli","MANUTENÇÃO","DAF CAMINHO/SAMARA","(16) 3040-9531","Layout XML","T.I","22/10/2026 16:31","30/10/2026 11:54",7.8,"30/10/2026","Implementação de layout TI"],
      ["HIST-123","10-2026","Isabelli","PEDÁGIO","Rasador","(54) 99244-3338","Contestação","MoveMais","27/10/2026 17:28","05/11/2026 16:25",9.0,"05/11/2026","Aberto chamado via email para Move Mais"],
      ["HIST-124","10-2026","Isabelli","PEDÁGIO","Profitto","(49) 3441-7618","Contestação","MoveMais","27/10/2026 17:29","05/11/2026 16:34",9.0,"05/11/2026","Aberto chamado via email para Move Mais"],
      ["HIST-127","10-2026","Mirian","PEDÁGIO","KIELING MULTIMODAL","51 8971-4182","Contestação","MoveMais","29/10/2026 09:05","03/11/2026 15:18",5.3,"03/11/2026","Transferencia de cobrança para tag do veiculo"]
    ];

    var RAW_INITIAL_RECORDS = [
      {
        "id": "REC-RETRO-001",
        "mes": "11-2026",
        "operator": "Isabelli",
        "product": "MANUTENÇÃO",
        "client": "DAF FORNECEDORA - ITAITINGA",
        "contact": "(85) 99699-0138",
        "solicitacao": "Erro de integração",
        "terceiro": "T.I",
        "bitrixLink": "https://truckpag.bitrix24.com.br/online/?IM_DIALOG=chat276039",
        "dafRede": "DAF FORNECEDORA",
        "dafMunicipio": "ITAITINGA/CE",
        "status": "Em andamento",
        "startDate": "30/10/2026 09:00",
        "endDate": "",
        "durationDays": null,
        "returnDate": "07/11/2026",
        "isAutoReturn": true,
        "description": "layout"
      },
      {
        "id": "REC-RETRO-002",
        "mes": "11-2026",
        "operator": "Isabelli",
        "product": "PEDÁGIO",
        "client": "TRANSCAMILA",
        "contact": "(43) 99680-3737",
        "solicitacao": "Cobrança fora da TAG",
        "terceiro": "MoveMais",
        "bitrixLink": "",
        "dafRede": "",
        "dafMunicipio": "",
        "status": "Em andamento",
        "startDate": "27/10/2026 15:15",
        "endDate": "",
        "durationDays": null,
        "returnDate": "06/11/2026",
        "isAutoReturn": true,
        "description": "RJG6D24 atribuida a tag / Aguardando inclusão da AOX5C70"
      },
      {
        "id": "REC-RETRO-003",
        "mes": "11-2026",
        "operator": "Isabelli",
        "product": "PEDÁGIO",
        "client": "JC GRUBER",
        "contact": "(47) 99621-7041",
        "solicitacao": "Contestação",
        "terceiro": "MoveMais",
        "bitrixLink": "",
        "dafRede": "",
        "dafMunicipio": "",
        "status": "Em andamento",
        "startDate": "03/11/2026 09:00",
        "endDate": "",
        "durationDays": null,
        "returnDate": "19/11/2026",
        "isAutoReturn": true,
        "description": "Protocolo de contestação 13452813487"
      },
      {
        "id": "REC-RETRO-004",
        "mes": "11-2026",
        "operator": "Isabelli",
        "product": "PEDÁGIO",
        "client": "bennter campo bom",
        "contact": "(51) 99331-2805",
        "solicitacao": "Contestação",
        "terceiro": "MoveMais",
        "bitrixLink": "",
        "dafRede": "",
        "dafMunicipio": "",
        "status": "Em andamento",
        "startDate": "16/10/2026 09:00",
        "endDate": "",
        "durationDays": null,
        "returnDate": "01/11/2026",
        "isAutoReturn": true,
        "description": "Contestação de passagem em rodovia pedagiada."
      },
      {
        "id": "REC-RETRO-005",
        "mes": "11-2026",
        "operator": "Mirian",
        "product": "PEDÁGIO",
        "client": "GP TRANSPORTE",
        "contact": "(14) 99689-6964",
        "solicitacao": "Contestação",
        "terceiro": "MoveMais",
        "bitrixLink": "",
        "dafRede": "",
        "dafMunicipio": "",
        "status": "Em andamento",
        "startDate": "26/10/2026 09:00",
        "endDate": "",
        "durationDays": null,
        "returnDate": "11/11/2026",
        "isAutoReturn": true,
        "description": "Contestação de pedágio."
      },
      {"id": "REC-089", "mes": "11-2026", "operator": "Mirian", "product": "PEDÁGIO", "client": "Rapido Igrejinha", "contact": "(51) 98112-9045", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "06/11/2026 17:02", "endDate": "", "durationDays": null, "returnDate": "22/11/2026", "isAutoReturn": true, "description": "Contestação de passagem de pedágio."},
      {"id": "REC-087", "mes": "11-2026", "operator": "Mirian", "product": "MANUTENÇÃO", "client": "DAF ALIS - CUIABA | 60506 |", "contact": "(65) 99665-6898", "solicitacao": "Erro de integração", "terceiro": "T.I", "bitrixLink": "https://truckpag.bitrix24.com.br/workgroups/group/12/tasks/task/view/4087/", "dafRede": "DAF ALIS", "dafMunicipio": "CUIABA/MT", "status": "Em andamento", "startDate": "05/11/2026 16:16", "endDate": "", "durationDays": null, "returnDate": "13/11/2026", "isAutoReturn": true, "description": "Erro de layout xml na emissão DealerNet."},
      {"id": "REC-086", "mes": "11-2026", "operator": "Mirian", "product": "PEDÁGIO", "client": "RMK TRANSPORTES E LOGISTICA", "contact": "(51) 98015-6189", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "05/11/2026 15:21", "endDate": "", "durationDays": null, "returnDate": "21/11/2026", "isAutoReturn": true, "description": "Exclusão da placa no contrato ativo e estorno de taxa."},
      {"id": "REC-084", "mes": "11-2026", "operator": "Mirian", "product": "PEDÁGIO", "client": "Andrei, TRANSPORTES WOLSCHICK", "contact": "(45) 9999-2586", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "05/11/2026 11:05", "endDate": "", "durationDays": null, "returnDate": "21/11/2026", "isAutoReturn": true, "description": "Passagem duplicada em rodovia pedagiada."},
      {"id": "REC-083", "mes": "11-2026", "operator": "Mirian", "product": "PEDÁGIO", "client": "Globopiso", "contact": "(48) 99610-0095", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "05/11/2026 08:33", "endDate": "", "durationDays": null, "returnDate": "21/11/2026", "isAutoReturn": true, "description": "Transferência de cobrança free flow."},
      {"id": "REC-082", "mes": "11-2026", "operator": "Mirian", "product": "PEDÁGIO", "client": "COESUL-CONSTRUTORA EXTREMO SUL", "contact": "(51) 99883-7068", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "04/11/2026 17:23", "endDate": "", "durationDays": null, "returnDate": "20/11/2026", "isAutoReturn": true, "description": "Transferência de cobrança free flow."},
      {"id": "REC-081-O", "mes": "11-2026", "operator": "Leandro", "product": "PEDÁGIO", "client": "Holdi Transportes", "contact": "(47) 99122-3344", "solicitacao": "Contestação", "terceiro": "MoveMais", "bitrixLink": "", "dafRede": "", "dafMunicipio": "", "status": "Em andamento", "startDate": "10/11/2026 12:01", "endDate": "", "durationDays": null, "returnDate": "26/11/2026", "isAutoReturn": true, "description": "Contestação de evasão de pedágio."},

      {"id": "REC-088", "mes": "11-2026", "operator": "Leandro", "product": "ABASTECIMENTO", "client": "HB TRANSPORTE", "contact": "(47) 99245-0912", "solicitacao": "Erro de integração", "terceiro": "T.I", "status": "Concluído", "startDate": "05/11/2026 16:54", "endDate": "06/11/2026 11:07", "durationDays": 0.8, "returnDate": "06/11/2026", "description": "Erro de integração e relatório no aplicativo."},
      {"id": "REC-085", "mes": "11-2026", "operator": "Isabelli", "product": "PEDÁGIO", "client": "Daniel Ludovico", "contact": "(49) 98834-6580", "solicitacao": "Isenção", "terceiro": "Financeiro", "status": "Concluído", "startDate": "05/11/2026 15:14", "endDate": "09/11/2026 08:29", "durationDays": 3.7, "returnDate": "09/11/2026", "description": "Isenção de mensalidade faturas (Novembro)."}
    ].concat(COMPACT_HISTORICAL_DONE.map(function(arr) {
      return {
        id: arr[0],
        mes: arr[1],
        operator: arr[2],
        product: arr[3],
        client: arr[4],
        contact: arr[5],
        solicitacao: arr[6],
        terceiro: arr[7],
        bitrixLink: "",
        dafRede: "",
        dafMunicipio: "",
        status: "Concluído",
        startDate: arr[8],
        endDate: arr[9],
        durationDays: arr[10],
        returnDate: arr[11],
        isAutoReturn: false,
        description: arr[12]
      };
    }));

    var INITIAL_ID_SET = {};
    RAW_INITIAL_RECORDS.forEach(function(r) { INITIAL_ID_SET[r.id] = true; });

// TOAST NOTIFICATION (AVISO DISCRETO E NÃO-BLOQUEANTE)
    // =========================================================================
    function showToast(message, isWarn) {
      var container = document.getElementById('toastContainer');
      if (!container) return;
      var el = document.createElement('div');
      el.className = 'toast-msg' + (isWarn ? ' warn' : '');
      el.innerHTML = '<span>' + (isWarn ? '⚠️' : '✓') + '</span><span>' + escapeHtml(message) + '</span>';
      container.appendChild(el);
      requestAnimationFrame(function() {
        el.classList.add('show');
      });
      setTimeout(function() {
        el.classList.remove('show');
        setTimeout(function() {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 250);
      }, 2500);
    }

    // =========================================================================
    // UTILITÁRIOS DE DATA E NORMALIZAÇÃO (INCLUINDO parseDateBR)
    // =========================================================================
    function escapeHtml(str) {
      if (str === null || str === undefined) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/\x27/g, "&#39;");
    }

    function parseDateBR(str) {
      if (!str) return null;
      var s = String(str).trim();
      if (!s || s === "-" || s === "null" || s === "undefined") return null;
      if (s.indexOf('T') !== -1) {
        var dtIso = new Date(s);
        return isNaN(dtIso.getTime()) ? null : dtIso;
      }
      if (s.indexOf('/') !== -1) {
        var parts = s.split(' ');
        var dmy = parts[0].split('/');
        if (dmy.length < 3) return null;
        var hm = parts[1] ? parts[1].split(':') : [0, 0];
        var dtBr = new Date(
          parseInt(dmy[2], 10),
          parseInt(dmy[1], 10) - 1,
          parseInt(dmy[0], 10),
          parseInt(hm[0] || 0, 10),
          parseInt(hm[1] || 0, 10)
        );
        return isNaN(dtBr.getTime()) ? null : dtBr;
      }
      var dtFallback = new Date(s);
      return isNaN(dtFallback.getTime()) ? null : dtFallback;
    }

    function formatOnlyDateBR(d) {
      if (!d) return "";
      var s = String(d).trim();
      if (!s || s === "-" || s === "A definir" || s === "null" || s === "undefined") return s === "A definir" ? "A definir" : "";

      var brMatch = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
      if (brMatch) {
        return brMatch[1] + "/" + brMatch[2] + "/" + brMatch[3];
      }

      var isoDateOnly = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (isoDateOnly) {
        return isoDateOnly[3] + "/" + isoDateOnly[2] + "/" + isoDateOnly[1];
      }

      if (s.indexOf('T') !== -1) {
        if (s.indexOf('T00:00:00') !== -1) {
          var p0 = s.split('T')[0].split('-');
          if (p0.length === 3) return p0[2] + "/" + p0[1] + "/" + p0[0];
        }
        var dt = new Date(s);
        if (!isNaN(dt.getTime())) {
          var dd = String(dt.getDate()).padStart(2, '0');
          var mm = String(dt.getMonth() + 1).padStart(2, '0');
          var yyyy = dt.getFullYear();
          return dd + "/" + mm + "/" + yyyy;
        }
      }
      return s;
    }

    function formatDateDisplay(d) {
      if (!d) return "-";
      var s = String(d).trim();
      if (s.indexOf('T') !== -1) {
        var dt = new Date(s);
        if (!isNaN(dt.getTime())) {
          var dd = String(dt.getDate()).padStart(2, '0');
          var mm = String(dt.getMonth() + 1).padStart(2, '0');
          var yyyy = dt.getFullYear();
          var hh = String(dt.getHours()).padStart(2, '0');
          var min = String(dt.getMinutes()).padStart(2, '0');
          return dd + "/" + mm + "/" + yyyy + " " + hh + ":" + min;
        }
      }
      return s;
    }

    function normalizeProduct(p) {
      var raw = String(p || "").trim().toUpperCase();
      if (raw.indexOf("ABAST") !== -1) return "ABASTECIMENTO";
      if (raw.indexOf("MANUT") !== -1) return "MANUTENÇÃO";
      if (raw.indexOf("PED") !== -1) return "PEDÁGIO";
      return raw || "PEDÁGIO";
    }

    
    function normalizeSolicitacaoV32(product, sol, desc, terceiro) {
      var p = normalizeProduct(product);
      var s = String(sol || "").trim();
      var d = String(desc || "").toLowerCase();
      var sl = s.toLowerCase();

      if (sl === "e-mail em supressão" || sl === "email em supressao" || sl === "ip/e-mail em supressão" || sl === "ip/email em supressao" || sl === "e-mail/ip em supressão") {
        return "E-mail/IP em supressão";
      }
      if (sl === "liberação de tela" || sl === "liberacao de tela" || sl === "liberação/correção de tela" || sl === "correção/liberação de tela" || sl === "correção/liberação tela") {
        return "Correção/Liberação de tela";
      }
      if (sl === "integração api" || sl === "integracao api" || sl === "erro de integração" || sl === "erro de integracao") {
        return p === "MANUTENÇÃO" ? "Layout XML" : "Erro de integração";
      }
      if (sl === "logistica" || sl === "logística" || sl === "rastreamento de cartão" || sl === "rastreamento cartao" || sl === "rastreamento cartão") {
        return p === "PEDÁGIO" ? "Rastreamento TAG" : "Rastreamento cartão";
      }
      if (sl === "chamado t.i" || sl === "chamado ti") {
        if (d.indexOf("supress") !== -1) return "E-mail/IP em supressão";
        if (d.indexOf("tela") !== -1 || d.indexOf("acesso") !== -1 || d.indexOf("libera") !== -1) return "Correção/Liberação de tela";
        if (p === "MANUTENÇÃO" || d.indexOf("xml") !== -1 || d.indexOf("layout") !== -1) return "Layout XML";
        return "Erro de integração";
      }
      if (sl === "correção de nota" || sl === "correcao de nota" || sl === "outros") {
        if (p === "MANUTENÇÃO") return "Layout XML";
        if (p === "ABASTECIMENTO") return "Correção/Liberação de tela";
        return "Isenção";
      }
      return s || (p === "MANUTENÇÃO" ? "Layout XML" : (p === "ABASTECIMENTO" ? "Rastreamento cartão" : "Contestação"));
    }

    function normalizeStatus(st) {
      var raw = String(st || "").trim().toLowerCase();
      if (raw.indexOf("excl") !== -1 || raw.indexOf("delet") !== -1 || raw.indexOf("remov") !== -1) return "Excluído";
      if (raw.indexOf("concl") !== -1 || raw.indexOf("finaliz") !== -1 || raw.indexOf("encerr") !== -1 || raw.indexOf("resolv") !== -1) return "Concluído";
      if (raw.indexOf("canc") !== -1) return "Cancelado";
      return "Em andamento";
    }

    function getCurrentMonthKey() {
      var now = new Date();
      return String(now.getMonth() + 1).padStart(2, '0') + '-' + now.getFullYear();
    }

    function normalizeMes(m) {
      var fallback = getCurrentMonthKey();
      if (!m) return fallback;
      var s = String(m).trim().toLowerCase();
      var mmYyyy = s.match(/^(\d{1,2})[-\/](\d{4})$/);
      if (mmYyyy) return String(mmYyyy[1]).padStart(2, '0') + "-" + mmYyyy[2];
      var brFull = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
      if (brFull) return brFull[2] + "-" + brFull[3];
      var isoFull = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (isoFull) return isoFull[2] + "-" + isoFull[1];
      var curYear = String(new Date().getFullYear());
      if (s.indexOf("12") !== -1 || s.indexOf("dez") !== -1) return "12-" + curYear;
      if (s.indexOf("11") !== -1 || s.indexOf("nov") !== -1) return "11-" + curYear;
      if (s.indexOf("10") !== -1 || s.indexOf("out") !== -1) return "10-" + curYear;
      if (s.indexOf("09") !== -1 || s.indexOf("set") !== -1 || s.indexOf("9") !== -1) return "09-" + curYear;
      if (s.indexOf("08") !== -1 || s.indexOf("ago") !== -1 || s.indexOf("8") !== -1) return "08-" + curYear;
      if (s.indexOf("07") !== -1 || s.indexOf("jul") !== -1 || s.indexOf("7") !== -1) return "07-" + curYear;
      return fallback;
    }

    function isBlacklisted(ticket) {
      if (!ticket) return false;
      var id = String(ticket.id || ticket['id'] || ticket['ID'] || "").trim();
      var client = String(ticket.client || ticket['Cliente'] || "").trim().toLowerCase();
      return (id === "REC-090" || client.indexOf("knbei") !== -1);
    }

    // =========================================================================
    // GESTÃO DE OPERADOR ATIVO & ESCALABILIDADE DA EQUIPE
    // =========================================================================
    function getTeamList() {
      var defaults = ["Leandro", "Mirian", "Isabelli"];
      try {
        var saved = localStorage.getItem(TEAM_LIST_KEY);
        if (saved) {
          var arr = JSON.parse(saved);
          if (Array.isArray(arr) && arr.length > 0) return arr;
        }
      } catch(e) {}
      return defaults;
    }

    function saveTeamList(list) {
      try { localStorage.setItem(TEAM_LIST_KEY, JSON.stringify(list)); } catch(e) {}
    }

    function getActiveOperator() {
      try {
        var op = localStorage.getItem(OPERATOR_KEY);
        if (op) return op;
      } catch(e) {}
      return "Leandro";
    }

    function setActiveOperator(name) {
      try { localStorage.setItem(OPERATOR_KEY, name); } catch(e) {}
    }

    function refreshOperatorDropdowns() {
      var team = getTeamList();
      var active = getActiveOperator();
      if (team.indexOf(active) === -1) {
        team.push(active);
        saveTeamList(team);
      }

      var topSel = document.getElementById('activeOperatorSelect');
      if (topSel) {
        topSel.innerHTML = team.map(function(m) {
          return '<option value="' + escapeHtml(m) + '">' + escapeHtml(m) + '</option>';
        }).join('') + '<option value="__NEW__">+ Novo Operador...</option>';
        topSel.value = active;
      }

      var filtSel = document.getElementById('filterAgentSelect');
      if (filtSel) {
        var curFilt = filtSel.value;
        filtSel.innerHTML = '<option value="">Agente: Todos</option>' + team.map(function(m) {
          return '<option value="' + escapeHtml(m) + '">' + escapeHtml(m) + '</option>';
        }).join('');
        filtSel.value = curFilt;
      }

      ['modalOperatorSelect', 'editDrawerOperator'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) {
          var cur = el.value;
          el.innerHTML = team.map(function(m) {
            return '<option value="' + escapeHtml(m) + '">' + escapeHtml(m) + '</option>';
          }).join('');
          if (cur && team.indexOf(cur) !== -1) el.value = cur;
        }
      });
    }

    function handleActiveOperatorChange() {
      var sel = document.getElementById('activeOperatorSelect');
      if (!sel) return;
      if (sel.value === '__NEW__') {
        var newName = prompt("Digite o nome do novo integrante da equipe:");
        if (newName && newName.trim()) {
          var clean = newName.trim();
          var team = getTeamList();
          if (team.indexOf(clean) === -1) {
            team.push(clean);
            saveTeamList(team);
          }
          setActiveOperator(clean);
          refreshOperatorDropdowns();
          showToast("Operador ativo alterado para " + clean);
        } else {
          sel.value = getActiveOperator();
        }
        return;
      }
      setActiveOperator(sel.value);
      showToast("Sessão ativa: " + sel.value);
    }

    // =========================================================================
    // PERSISTÊNCIA À PROVA DE FALHAS (TOMBSTONES + FILA DE MUTAÇÕES PENDENTES)
    // =========================================================================
    function getDeletedIds() {
      var base = ["REC-090", "knbei", "knbei lucas"];
      try {
        var raw = localStorage.getItem(TOMBSTONE_KEY);
        if (raw) {
          var arr = JSON.parse(raw);
          if (Array.isArray(arr)) {
            arr.forEach(function(item) {
              if (base.indexOf(item) === -1) base.push(item);
            });
          }
        }
      } catch(e) {}
      return base;
    }

    function saveDeletedIds(arr) {
      try { localStorage.setItem(TOMBSTONE_KEY, JSON.stringify(arr)); } catch(e) {}
    }

    function isDeletedTicket(ticket, delList) {
      if (!ticket) return false;
      if (isBlacklisted(ticket)) return true;
      if (ticket.isDeleted === true || ticket.isDeleted === "true") return true;
      var rawSt = ticket.status !== undefined ? ticket.status : ticket['Status'];
      if (rawSt && normalizeStatus(rawSt) === "Excluído") return true;
      var list = delList || getDeletedIds();
      var tid = String(ticket.id || ticket['id'] || ticket['ID'] || "").trim();
      return tid ? (list.indexOf(tid) !== -1) : false;
    }

    function getPendingOps() {
      try {
        var raw = localStorage.getItem(PENDING_KEY);
        if (raw) {
          var obj = JSON.parse(raw);
          if (obj && typeof obj === "object") return obj;
        }
      } catch(e) {}
      return {};
    }

    function savePendingOps(ops) {
      try { localStorage.setItem(PENDING_KEY, JSON.stringify(ops)); } catch(e) {}
    }

    function registerPendingOp(actionType, ticket) {
      if (!ticket || !ticket.id) return;
      var ops = getPendingOps();
      ops[String(ticket.id).trim()] = {
        action: actionType,
        ticket: ticket,
        timestamp: Date.now(),
        confirmed: false
      };
      savePendingOps(ops);
    }

    var KNOWN_SHEET_IDS_KEY = "truckpag_sheet_known_ids_v44";
    var hasLoadedFromSheet = false;

    function getKnownSheetIds() {
      try {
        var raw = localStorage.getItem(KNOWN_SHEET_IDS_KEY);
        if (raw) {
          var obj = JSON.parse(raw);
          if (obj && typeof obj === "object") return obj;
        }
      } catch(e) {}
      return {};
    }

    function saveKnownSheetIds(map) {
      try { localStorage.setItem(KNOWN_SHEET_IDS_KEY, JSON.stringify(map)); } catch(e) {}
    }

    function normTextVal(v) {
      return String(v === null || v === undefined ? "" : v).replace(/\r\n/g, "\n").trim();
    }

    function isTicketSyncedWithSheet(sheetTicket, localTicket) {
      if (!sheetTicket || !localTicket) return false;
      return (
        normalizeStatus(sheetTicket.status) === normalizeStatus(localTicket.status) &&
        normalizeProduct(sheetTicket.product) === normalizeProduct(localTicket.product) &&
        normTextVal(sheetTicket.solicitacao) === normTextVal(localTicket.solicitacao) &&
        normTextVal(sheetTicket.terceiro) === normTextVal(localTicket.terceiro) &&
        normTextVal(sheetTicket.client) === normTextVal(localTicket.client) &&
        normTextVal(sheetTicket.operator) === normTextVal(localTicket.operator) &&
        normTextVal(sheetTicket.contact) === normTextVal(localTicket.contact) &&
        formatOnlyDateBR(sheetTicket.returnDate) === formatOnlyDateBR(localTicket.returnDate) &&
        normTextVal(sheetTicket.bitrixLink) === normTextVal(localTicket.bitrixLink) &&
        normTextVal(sheetTicket.manutencaoTipo) === normTextVal(localTicket.manutencaoTipo) &&
        normTextVal(sheetTicket.dafRede) === normTextVal(localTicket.dafRede) &&
        normTextVal(sheetTicket.dafMunicipio) === normTextVal(localTicket.dafMunicipio) &&
        normTextVal(sheetTicket.description) === normTextVal(localTicket.description) &&
        normTextVal(sheetTicket.endDate) === normTextVal(localTicket.endDate)
      );
    }

    function countPopulatedFields(t) {
      if (!t) return 0;
      var score = 0;
      if (t.description) score += 2 + Math.min(5, Math.floor(String(t.description).length / 20));
      if (t.bitrixLink) score += 2;
      if (t.contact) score += 1;
      if (t.returnDate && t.returnDate !== 'A definir') score += 1;
      if (t.dafRede) score += 1;
      if (t.dafMunicipio) score += 1;
      if (t.manutencaoTipo) score += 1;
      if (t.endDate) score += 2;
      return score;
    }

    function pickBestSheetTicket(existing, candidate) {
      if (!existing) return candidate;
      if (!candidate) return existing;
      var eTime = existing.updatedAt ? Date.parse(existing.updatedAt) : NaN;
      var cTime = candidate.updatedAt ? Date.parse(candidate.updatedAt) : NaN;
      if (!isNaN(eTime) && !isNaN(cTime) && eTime !== cTime) {
        return cTime > eTime ? candidate : existing;
      }
      if (!isNaN(cTime) && isNaN(eTime)) return candidate;
      if (!isNaN(eTime) && isNaN(cTime)) return existing;
      return countPopulatedFields(candidate) >= countPopulatedFields(existing) ? candidate : existing;
    }

    function confirmPendingOp(ticketId) {
      if (!ticketId) return;
      var ops = getPendingOps();
      var key = String(ticketId).trim();
      if (ops[key]) {
        delete ops[key];
        savePendingOps(ops);
      }
    }

    function pruneConfirmedOps(sheetMap, delList) {
      var ops = getPendingOps();
      var now = Date.now();
      var changed = false;
      var deletedSet = delList || getDeletedIds();
      Object.keys(ops).forEach(function(k) {
        var op = ops[k];
        if (!op) return;
        if (sheetMap) {
          if (op.action === "delete") {
            if (deletedSet.indexOf(k) !== -1 && !sheetMap[k]) {
              delete ops[k];
              changed = true;
              return;
            }
          } else if (op.ticket && isTicketSyncedWithSheet(sheetMap[k], op.ticket)) {
            delete ops[k];
            changed = true;
            return;
          }
          if (op.confirmed) {
            delete ops[k];
            changed = true;
          }
        }
      });
      if (changed) savePendingOps(ops);
      return ops;
    }

    function getStoredTickets() {
      var delList = getDeletedIds();
      var map = {};

      RAW_INITIAL_RECORDS.forEach(function(r) {
        if (!isDeletedTicket(r, delList)) {
          var copy = Object.assign({}, r);
          copy.returnDate = formatOnlyDateBR(copy.returnDate);
          map[r.id] = copy;
        }
      });

      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            parsed.forEach(function(t) {
              if (t && t.id && !isDeletedTicket(t, delList)) {
                t.product = normalizeProduct(t.product);
                t.solicitacao = normalizeSolicitacaoV32(t.product, t.solicitacao, t.description, t.terceiro);
                t.status = normalizeStatus(t.status);
                t.returnDate = formatOnlyDateBR(t.returnDate);
                map[t.id] = t;
              }
            });
          }
        }
      } catch(e) {}

      var ops = getPendingOps();
      Object.keys(ops).forEach(function(id) {
        var op = ops[id];
        if (op.action === "delete") {
          delete map[id];
        } else if (op.ticket && !isDeletedTicket(op.ticket, delList)) {
          op.ticket.returnDate = formatOnlyDateBR(op.ticket.returnDate);
          map[id] = op.ticket;
        }
      });

      return Object.keys(map).map(function(k) { return map[k]; });
    }

    function saveStoredTickets() {
      var delList = getDeletedIds();
      var clean = allTickets.filter(function(t) { return !isDeletedTicket(t, delList); });
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch(e) {}
    }

    var allTickets = getStoredTickets();
    var activeSelectedTicket = null;
    var modalAutoReturnFlag = false;
    var filterOnlyOverdue = false;
    var isSyncingNow = false;
    var inFlightMutations = {};

    function mapSheetRowToTicket(row) {
      var tid = String(row.id || row['ID'] || row['Código'] || "").trim();
      var client = String(row.client || row['Cliente'] || "").trim();
      var prod = normalizeProduct(row.product || row['Produto'] || "PEDÁGIO");
      var st = normalizeStatus(row.status || row['Status'] || "Em andamento");
      var sol = normalizeSolicitacaoV32(prod, row.solicitacao || row['Solicitação'] || "Contestação", row.description || row['Descrição'] || "", row.terceiro || row['Terceiro'] || "");
      var terceiro = String(row.terceiro || row['Terceiro'] || "MoveMais").trim();
      var op = String(row.operator || row['Responsável'] || "Leandro").trim();
      var contact = String(row.contact || row['Contato'] || "").trim();
      var bitrix = String(row.bitrixLink || row['Bitrix'] || "").trim();
      var dafRede = String(row.dafRede || row['Casa DAF'] || "").trim();
      var dafMuni = String(row.dafMunicipio || row['Município'] || "").trim();
      var manutTipo = String(row.manutencaoTipo || row['Tipo Manutenção'] || (prod === "MANUTENÇÃO" && dafRede ? "Estabelecimento" : "")).trim();
      var desc = String(row.description || row['Descrição'] || "").trim();
      var start = formatDateDisplay(row.startDate || row['Data de início'] || "");
      var end = formatDateDisplay(row.endDate || row['Data de término'] || "");
      var ret = formatOnlyDateBR(row.returnDate || row['Data de Retorno'] || "");
      var dur = (row.durationDays !== undefined && row.durationDays !== null && row.durationDays !== "") ? parseFloat(row.durationDays) : null;
      var mes = normalizeMes(row.mes || row['Mês'] || start);
      var isAuto = row.isAutoReturn === true || row.isAutoReturn === "true";

      return {
        id: tid,
        mes: mes,
        operator: op,
        product: prod,
        client: client,
        contact: contact,
        solicitacao: sol,
        terceiro: terceiro,
        bitrixLink: bitrix,
        manutencaoTipo: manutTipo,
        dafRede: dafRede,
        dafMunicipio: dafMuni,
        status: st,
        startDate: start === "-" ? "" : start,
        endDate: end === "-" ? "" : end,
        durationDays: isNaN(dur) ? null : dur,
        returnDate: ret,
        isAutoReturn: isAuto,
        description: desc,
        updatedAt: String(row.updatedAt || "")
      };
    }

    function setSyncBadge(state, text) {
      var ind = document.getElementById('syncStatusIndicator');
      if (!ind) return;
      ind.className = 'sync-status' + (state ? ' ' + state : '');
      ind.innerText = text;
    }

    function flushPendingOps() {
      var ops = getPendingOps();
      var ids = Object.keys(ops);
      if (ids.length === 0) return Promise.resolve();

      // Fila sequencial: envia UMA mutação por vez para não estourar o LockService do Apps Script
      var chain = Promise.resolve();
      ids.forEach(function(id) {
        var op = ops[id];
        if (!op || op.confirmed) return;
        chain = chain.then(function() {
          if (inFlightMutations[id]) return inFlightMutations[id];
          return sendMutationToSheet(op.action, op.ticket, true);
        });
      });
      return chain;
    }

    function sendMutationToSheet(actionType, ticketData, isRetry) {
      var tid = String(ticketData.id || "").trim();
      if (!isRetry) {
        registerPendingOp(actionType, ticketData);
      }
      setSyncBadge('syncing', '⏳ Salvando...');

      var knownIds = getKnownSheetIds();
      var isInitialSeed = typeof INITIAL_ID_SET !== "undefined" && !!INITIAL_ID_SET[tid];

      var cleanPayloadTicket = Object.assign({}, ticketData, {
        id: tid,
        returnDate: formatOnlyDateBR(ticketData.returnDate)
      });

      function postPayload(act, payloadObj) {
        return fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            apiKey: API_KEY,
            action: act,
            id: tid,
            ticket: payloadObj
          })
        }).then(function(res) { return res.text(); });
      }

      var reqPromise;

      if (actionType === "delete") {
        var tombstoneTicket = Object.assign({}, cleanPayloadTicket, {
          status: "Excluído",
          isDeleted: true,
          updatedAt: new Date().toISOString()
        });
        var tombAct = (knownIds[tid] || !hasLoadedFromSheet) ? "update" : "create";
        reqPromise = postPayload(tombAct, tombstoneTicket)
          .then(function(rawText) {
            var parsed = null;
            try { parsed = JSON.parse(rawText); } catch(e) {}
            if (parsed && parsed.status === "error" && tombAct === "update") {
              return postPayload("create", tombstoneTicket);
            }
          })
          .then(function() {
            var k = getKnownSheetIds();
            k[tid] = true;
            saveKnownSheetIds(k);
            confirmPendingOp(tid);
            setSyncBadge('', '↻ ● Sincronizado');
            if (!isRetry) {
              setTimeout(function() { syncFromGoogleSheets(false); }, 1500);
            }
          })
          .catch(function(err) {
            console.warn("Falha temporária na exclusão:", err);
            setSyncBadge('offline', '↻ ● Pendente');
          });
      } else {
        var effectiveAction = actionType;
        if (actionType === "update" && !knownIds[tid] && (hasLoadedFromSheet || isInitialSeed)) {
          effectiveAction = "create";
        }

        reqPromise = postPayload(effectiveAction, cleanPayloadTicket)
        .then(function(rawText) {
          var parsed = null;
          try { parsed = JSON.parse(rawText); } catch(e) {}
          if (parsed && parsed.status === "error" && effectiveAction === "update") {
            return postPayload("create", cleanPayloadTicket).then(function(retryText) {
              var retryParsed = null;
              try { retryParsed = JSON.parse(retryText); } catch(e) {}
              if (retryParsed && retryParsed.status === "error") {
                throw new Error(retryParsed.message || "Erro ao criar linha na planilha");
              }
            });
          }
          if (parsed && parsed.status === "error") {
            throw new Error(parsed.message || "Erro retornado pela planilha");
          }
        })
        .then(function() {
          if (effectiveAction === "create") {
            var k = getKnownSheetIds();
            k[tid] = true;
            saveKnownSheetIds(k);
          }
          confirmPendingOp(tid);
          setSyncBadge('', '↻ ● Sincronizado');
          if (!isRetry) {
            setTimeout(function() { syncFromGoogleSheets(false); }, 1500);
          }
        })
        .catch(function(err) {
          console.warn("Falha temporária no envio:", err);
          setSyncBadge('offline', '↻ ● Pendente');
        });
      }

      if (tid) {
        inFlightMutations[tid] = reqPromise.finally(function() {
          delete inFlightMutations[tid];
        });
        return inFlightMutations[tid];
      }
      return reqPromise;
    }

    function syncFromGoogleSheets(isManualClick) {
      if (isSyncingNow) return;
      isSyncingNow = true;
      setSyncBadge('syncing', '⏳ Sincronizando...');

      flushPendingOps().then(function() {
        return fetch(GOOGLE_SCRIPT_URL + "?t=" + Date.now(), {
          method: "GET",
          redirect: "follow"
        }).then(function(res) {
          return res.text().then(function(txt) {
            try { return JSON.parse(txt); }
            catch(e) { throw new Error("Resposta inválida do Apps Script"); }
          });
        });
      })
      .then(function(resp) {
        isSyncingNow = false;
        if (!resp || resp.status !== "success") {
          setSyncBadge('', '↻ ● Sincronizado');
          return;
        }

        hasLoadedFromSheet = true;
        var delList = getDeletedIds();
        var delChanged = false;
        if (Array.isArray(resp.deletedIds)) {
          resp.deletedIds.forEach(function(did) {
            var cleanDid = String(did || "").trim();
            if (cleanDid && delList.indexOf(cleanDid) === -1) {
              delList.push(cleanDid);
              delChanged = true;
            }
          });
        }

        var sheetMap = {};
        var knownMap = {};
        var activeDuplicateOfDeleted = [];
        if (Array.isArray(resp.data)) {
          var mappedRows = resp.data.map(mapSheetRowToTicket);
          mappedRows.forEach(function(t) {
            if (!t.id) return;
            knownMap[t.id] = true;
            if (t.status === "Excluído" || isDeletedTicket(t, delList)) {
              if (delList.indexOf(t.id) === -1) {
                delList.push(t.id);
                delChanged = true;
              }
            }
          });
          mappedRows.forEach(function(t) {
            if (!t.id) return;
            if (delList.indexOf(t.id) !== -1 || isDeletedTicket(t, delList)) {
              if (t.status !== "Excluído" && activeDuplicateOfDeleted.indexOf(t.id) === -1) {
                activeDuplicateOfDeleted.push(t.id);
              }
              return;
            }
            sheetMap[t.id] = pickBestSheetTicket(sheetMap[t.id], t);
          });
        }
        if (delChanged) saveDeletedIds(delList);
        saveKnownSheetIds(knownMap);

        // V67: Remove operações já confirmadas para evitar reenvios em loop que inflam a planilha
        var currentOps = getPendingOps();
        var opsModified = false;
        Object.keys(currentOps).forEach(function(opId) {
          var op = currentOps[opId];
          if (!op) { delete currentOps[opId]; opsModified = true; return; }
          if (op.confirmed || (op.action === "delete" && !sheetMap[opId])) {
            delete currentOps[opId];
            opsModified = true;
            return;
          }
          if (op.action !== "delete" && sheetMap[opId] && op.ticket) {
            var sTs = Date.parse(sheetMap[opId].updatedAt || "") || 0;
            var lTs = Date.parse(op.ticket.updatedAt || "") || 0;
            if (sTs >= lTs || isTicketSyncedWithSheet(sheetMap[opId], op.ticket)) {
              delete currentOps[opId];
              opsModified = true;
            }
          }
        });
        if (opsModified) savePendingOps(currentOps);

        var activePending = pruneConfirmedOps(sheetMap, delList);
        var mergedMap = {};

        RAW_INITIAL_RECORDS.forEach(function(r) {
          if (!isDeletedTicket(r, delList)) {
            var copy = Object.assign({}, r);
            copy.returnDate = formatOnlyDateBR(copy.returnDate);
            mergedMap[r.id] = copy;
          }
        });

        Object.keys(sheetMap).forEach(function(id) {
          if (delList.indexOf(id) !== -1) return;
          mergedMap[id] = sheetMap[id];
        });

        Object.keys(activePending).forEach(function(lid) {
          var op = activePending[lid];
          if (op.action === "delete" || delList.indexOf(lid) !== -1) {
            delete mergedMap[lid];
          } else if (op.ticket && !isDeletedTicket(op.ticket, delList)) {
            mergedMap[lid] = op.ticket;
          }
        });

        delList.forEach(function(did) {
          delete mergedMap[did];
        });

        var nextList = Object.keys(mergedMap).map(function(k) { return mergedMap[k]; });
        nextList.sort(function(a, b) {
          var da = parseDateBR(a.startDate);
          var db = parseDateBR(b.startDate);
          return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
        });

        allTickets = nextList;
        saveStoredTickets();
        setSyncBadge('', '↻ ● Sincronizado');
        renderAll();
        if (isManualClick) showToast("Base sincronizada com a equipe!");

        if (activeSelectedTicket) {
          var editForm = document.getElementById('drawerEditForm');
          if (!editForm || editForm.style.display !== 'flex') {
            var refreshed = allTickets.find(function(x) { return x.id === activeSelectedTicket.id; });
            if (refreshed) {
              var changedWhileOpen = !isTicketSyncedWithSheet(refreshed, activeSelectedTicket);
              openDrawer(refreshed, true);
              if (changedWhileOpen) {
                showToast("Card atualizado com alterações recentes da equipe!");
              }
            } else {
              closeDrawerDirect();
            }
          }
        }
      })
      .catch(function(err) {
        isSyncingNow = false;
        console.warn("Sincronização offline:", err);
        setSyncBadge('offline', '↻ ● Offline');
      });
    }

    function manualSyncNow() {
      syncFromGoogleSheets(true);
    }

    var lastFocusSyncAt = 0;
    function triggerVisibilitySync() {
      var now = Date.now();
      if (now - lastFocusSyncAt < 3000) return;
      lastFocusSyncAt = now;
      var modal = document.getElementById('modalOverlay');
      var editForm = document.getElementById('drawerEditForm');
      var modalOpen = modal && modal.style.display === 'flex';
      var editOpen = editForm && editForm.style.display === 'flex';
      if (!modalOpen && !editOpen) {
        syncFromGoogleSheets(false);
      }
    }

    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) triggerVisibilitySync();
    });
    window.addEventListener('focus', triggerVisibilitySync);

    setInterval(function() {
      var modal = document.getElementById('modalOverlay');
      var editForm = document.getElementById('drawerEditForm');
      var modalOpen = modal && modal.style.display === 'flex';
      var editOpen = editForm && editForm.style.display === 'flex';
      if (!modalOpen && !editOpen) {
        syncFromGoogleSheets(false);
      }
    }, 60000);

// CÁLCULOS DE DATA E SLA
    // =========================================================================
    function getElapsedTime(startDateStr) {
      var start = parseDateBR(startDateStr);
      if (!start || isNaN(start.getTime())) return '-';
      var now = new Date();
      var diffMs = Math.max(0, now - start);
      var mins = Math.floor(diffMs / 60000);
      var hours = Math.floor(mins / 60);
      var days = Math.floor(hours / 24);
      if (days > 0) return days + 'd ' + (hours % 24) + 'h';
      if (hours > 0) return hours + 'h ' + (mins % 60) + 'm';
      return mins + 'm';
    }

    function isManualReturnPastDue(returnDateStr) {
      var clean = formatOnlyDateBR(returnDateStr);
      if (!clean || clean === 'A definir' || clean.indexOf('/') === -1) return false;
      var parts = clean.split('/');
      var end = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]), 23, 59, 59, 999);
      return end.getTime() < Date.now();
    }
    function getRemainingTime(returnDateStr) {
      var cleanStr = formatOnlyDateBR(returnDateStr);
      if (!cleanStr || cleanStr === "A definir") return { text: "Sem Prazo", "class": "", isUrgent: false };
      var target = null;
      if (cleanStr.indexOf('/') !== -1) {
        var parts = cleanStr.split('/');
        target = new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10), 23, 59);
      }
      if (!target || isNaN(target.getTime())) return { text: "Sem Prazo", "class": "", isUrgent: false };

      var now = new Date();
      var diffMs = target - now;

      if (diffMs < 0) {
        var lateDays = Math.ceil(Math.abs(diffMs) / (1000 * 60 * 60 * 24));
        return { text: "Atrasado " + lateDays + "d", "class": "late", isUrgent: true };
      }
      var remHours = Math.floor(diffMs / (1000 * 60 * 60));
      var remDays = Math.floor(remHours / 24);
      if (remDays === 0) return { text: "Vence Hoje", "class": "today", isUrgent: true };
      return { text: "Faltam " + remDays + "d", "class": "", isUrgent: false };
    }

    function calcMedian(vals) {
      if (!vals || vals.length === 0) return 0;
      var sorted = vals.slice().sort(function(a, b) { return a - b; });
      var mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 !== 0 ? sorted[mid] : ((sorted[mid - 1] + sorted[mid]) / 2);
    }

    function calcCurrentSlaStats(useBiFilters) {
      var completed = useBiFilters && typeof getBiFilteredTickets === 'function' ? getBiFilteredTickets('Concluído').filter(function(t) { return t.durationDays !== null; }) : allTickets.filter(function(t) { return t.status === 'Concluído' && t.durationDays !== null; });
      var map = {};
      var defaultServices = ['Contestação', 'Erro de integração', 'Exceção VPO', 'Correção/Liberação de tela', 'Rastreamento TAG', 'E-mail/IP em supressão', 'Isenção', 'Cancelamento', 'Cobrança fora da TAG', 'Alterar status da TAG', 'Layout XML', 'Rastreamento cartão'];
      defaultServices.forEach(function(s) {
        map[s] = { count: 0, sum: 0, vals: [], mean: 0, median: 0 };
      });
      completed.forEach(function(t) {
        var s = getDisplaySolicitation(t) || 'Outros';
        var rawS = String(t.solicitacao || 'Outros');
        var third = getTicketThird(t) || 'Outros';
        var serviceThirdKey = s + '|' + third;
        var productKey = normalizeProduct(t.product) + '|' + s;
        var keys = Array.from(new Set([s, rawS, serviceThirdKey, productKey]));
        keys.forEach(function(key) {
          if (!map[key]) map[key] = { count: 0, sum: 0, vals: [], mean: 0, median: 0 };
          var dur = parseFloat(t.durationDays);
          if (!isNaN(dur)) {
            map[key].count++;
            map[key].sum += dur;
            map[key].vals.push(dur);
          }
        });
      });
      Object.keys(map).forEach(function(s) {
        if (map[s].count > 0) {
          map[s].mean = (map[s].sum / map[s].count).toFixed(1);
          map[s].median = calcMedian(map[s].vals).toFixed(1);
        }
      });
      return map;
    }

    function calcProductSlaStats() {
      var completed = allTickets.filter(function(t) { return t.status === 'Concluído' && t.durationDays !== null; });
      var map = {
        'PEDÁGIO': { count: 0, sum: 0, vals: [], mean: 0, median: 0 },
        'ABASTECIMENTO': { count: 0, sum: 0, vals: [], mean: 0, median: 0 },
        'MANUTENÇÃO': { count: 0, sum: 0, vals: [], mean: 0, median: 0 }
      };
      completed.forEach(function(t) {
        var p = normalizeProduct(t.product);
        if (map[p]) {
          var dur = parseFloat(t.durationDays);
          if (!isNaN(dur)) {
            map[p].count++;
            map[p].sum += dur;
            map[p].vals.push(dur);
          }
        }
      });
      Object.keys(map).forEach(function(p) {
        if (map[p].count > 0) {
          map[p].mean = (map[p].sum / map[p].count).toFixed(1);
          map[p].median = calcMedian(map[p].vals).toFixed(1);
        }
      });
      return map;
    }

    function getSlaGradientColors(days) {
      var val = parseFloat(days);
      if (isNaN(val)) return { color: "#9BA1B0", bg: "rgba(155,161,176,0.15)", border: "rgba(155,161,176,0.3)", pct: 0 };
      
      var r, g, b;
      if (val <= 5) {
        r = 0; g = 214; b = 89;
      } else if (val <= 12) {
        var t1 = (val - 5) / 7;
        r = Math.round(0 + t1 * 245);
        g = Math.round(214 + t1 * (158 - 214));
        b = Math.round(89 + t1 * (11 - 89));
      } else {
        var t2 = Math.min(1, (val - 12) / 10);
        r = Math.round(245 + t2 * (239 - 245));
        g = Math.round(158 + t2 * (68 - 158));
        b = Math.round(11 + t2 * (68 - 11));
      }
      var rgb = r + "," + g + "," + b;
      var pct = Math.min(100, Math.max(8, (val / 35) * 100));
      return {
        color: "rgb(" + rgb + ")",
        bg: "rgba(" + rgb + ", 0.16)",
        border: "rgba(" + rgb + ", 0.42)",
        pct: pct
      };
    }

    function toggleSidebar() {
      document.body.classList.toggle('sidebar-collapsed');
      var collapsed = document.body.classList.contains('sidebar-collapsed');
      var icon = document.getElementById('sidebarToggleIcon');
      if (icon) icon.textContent = collapsed ? '›' : '‹';
      var label = document.querySelector('.sidebar-toggle-label');
      if (label) label.textContent = collapsed ? 'Expandir menu' : 'Recolher menu';
    }

    var MONTH_NAMES_PT = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    function formatMonthOptionLabel(mesKey, isCurrent) {
      if (!mesKey) return 'Todos';
      var parts = String(mesKey).split('-');
      if (parts.length !== 2) return mesKey;
      var mIdx = parseInt(parts[0], 10) - 1;
      var name = MONTH_NAMES_PT[mIdx] || parts[0];
      return parts[0] + ' ' + name + (isCurrent ? ' (Vigente)' : '');
    }

    var monthSelectSynced = false;
    function syncMonthFilterDropdown() {
      var sel = document.getElementById('filterMonthSelect');
      if (!sel) return;
      var curKey = getCurrentMonthKey();
      var set = {};
      set[curKey] = true;
      ['07-2026', '08-2026', '09-2026', '10-2026', '11-2026', '12-2026'].forEach(function(k) { set[k] = true; });
      if (typeof allTickets !== 'undefined' && Array.isArray(allTickets)) {
        allTickets.forEach(function(t) {
          if (t && t.mes) set[normalizeMes(t.mes)] = true;
        });
      }
      var keys = Object.keys(set).sort(function(a, b) {
        var pa = a.split('-'), pb = b.split('-');
        return (parseInt(pb[1], 10) * 100 + parseInt(pb[0], 10)) - (parseInt(pa[1], 10) * 100 + parseInt(pa[0], 10));
      });
      var prevVal = monthSelectSynced ? sel.value : curKey;
      sel.innerHTML = keys.map(function(k) {
        return '<option value="' + k + '">' + formatMonthOptionLabel(k, k === curKey) + '</option>';
      }).join('') + '<option value="">Todos</option>';
      if (!monthSelectSynced) {
        sel.value = curKey;
      } else {
        sel.value = (prevVal && keys.indexOf(prevVal) === -1 && prevVal !== '') ? curKey : prevVal;
      }
      monthSelectSynced = true;
    }

    function ensureChristmasStyles() {
      if (document.getElementById('tpChristmasStyles')) return;
      var st = document.createElement('style');
      st.id = 'tpChristmasStyles';
      st.textContent =
        '@keyframes tpSnowFall { 0% { transform: translate3d(0, -28px, 0) rotate(0deg); opacity: 0; } 12% { opacity: 0.82; } 88% { opacity: 0.68; } 100% { transform: translate3d(18px, 105vh, 0) rotate(220deg); opacity: 0; } }' +
        '.xmas-snow-layer { position: fixed; inset: 0; pointer-events: none; z-index: 99990; overflow: hidden; display: none; }' +
        'body.theme-christmas .xmas-snow-layer { display: block !important; }' +
        '.xmas-flake { position: absolute; top: -28px; user-select: none; animation-name: tpSnowFall; animation-timing-function: linear; animation-iteration-count: infinite; color: rgba(255,255,255,0.62); text-shadow: 0 0 6px rgba(255,255,255,0.28); }' +
        'body.theme-light.theme-christmas .xmas-flake { color: rgba(148,163,184,0.52); text-shadow: 0 1px 2px rgba(255,255,255,0.95); }';
      (document.head || document.documentElement).appendChild(st);
    }

    function renderChristmasSnow(enabled) {
      ensureChristmasStyles();
      var layer = document.getElementById('xmasSnowLayer');
      if (!layer && document.body) {
        layer = document.createElement('div');
        layer.id = 'xmasSnowLayer';
        layer.className = 'xmas-snow-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
      }
      if (!layer) return;
      if (!enabled) {
        layer.style.display = 'none';
        layer.innerHTML = '';
        return;
      }
      layer.style.display = 'block';
      if (layer.children.length > 0) return;
      var glyphs = ['❄', '❅', '❆', '•'];
      var html = '';
      for (var i = 0; i < 30; i++) {
        var left = ((i * 3.32) + (i % 3) * 0.8).toFixed(2);
        var size = (9 + (i % 4) * 2.2).toFixed(1);
        var dur = (10 + (i % 7) * 1.9).toFixed(1);
        var delay = (-(i * 1.13) % 13).toFixed(2);
        var glyph = glyphs[i % glyphs.length];
        html += '<span class="xmas-flake" style="left:' + left + '%; font-size:' + size + 'px; animation-duration:' + dur + 's; animation-delay:' + delay + 's;">' + glyph + '</span>';
      }
      layer.innerHTML = html;
    }

    function syncThemeSidebarLabels() {
      var light = document.body.classList.contains('theme-light');
      var xmas = document.body.classList.contains('theme-christmas');
      var icon = document.getElementById('themeToggleIcon');
      if (icon) icon.textContent = light ? '☾' : '☀';
      var txt = document.getElementById('themeToggleText');
      if (txt) txt.textContent = light ? 'Tema Escuro' : 'Tema Claro';
      var button = document.getElementById('themeToggle');
      if (button) { button.title = light ? 'Ativar tema escuro' : 'Ativar tema claro'; button.setAttribute('aria-label', button.title); }
      var xbtn = document.getElementById('xmasThemeToggle');
      if (xbtn) xbtn.classList.toggle('active-xmas', xmas);
      var xtxt = document.getElementById('xmasToggleText');
      if (xtxt) xtxt.textContent = xmas ? 'Natal: Ativo' : 'Tema Natal';
    }

    window.toggleChristmasTheme = toggleChristmasTheme;
    function toggleChristmasTheme() {
      var active = document.body.classList.toggle('theme-christmas');
      syncThemeSidebarLabels();
      renderChristmasSnow(active);
      try { localStorage.setItem('backoffice-xmas-theme', active ? '1' : '0'); } catch(e) {}
      if (typeof showToast === 'function') {
        showToast(active ? 'Tema minimalista de Natal ativado ❄' : 'Tema de Natal desativado');
      }
    }

    window.triggerChristmasTreeMagic = triggerChristmasTreeMagic;
    function triggerChristmasTreeMagic(e) {
      if (e) e.stopPropagation();
      var treeCard = document.getElementById('sidebarXmasTreeCard');
      if (treeCard) {
        treeCard.classList.remove('tree-magic-pulse');
        void treeCard.offsetWidth;
        treeCard.classList.add('tree-magic-pulse');
      }
      var burstLayer = document.createElement('div');
      burstLayer.className = 'xmas-magic-burst-layer';
      burstLayer.setAttribute('aria-hidden', 'true');
      var icons = ['❄', '✨', '❅', '⭐', '❆', '🎄'];
      var rect = treeCard ? treeCard.getBoundingClientRect() : { left: 90, top: 320, width: 60, height: 60 };
      var originX = rect.left + rect.width / 2;
      var originY = rect.top + rect.height / 2;
      var html = '';
      for (var i = 0; i < 22; i++) {
        var angle = (Math.PI * 2 * i) / 22 + (i % 3) * 0.15;
        var dist = 55 + (i % 5) * 28;
        var dx = Math.round(Math.cos(angle) * dist) + 'px';
        var dy = Math.round(Math.sin(angle) * dist - 25) + 'px';
        var size = (11 + (i % 4) * 3) + 'px';
        var glyph = icons[i % icons.length];
        html += '<span class="xmas-burst-particle" style="left:' + originX + 'px; top:' + originY + 'px; font-size:' + size + '; --dx:' + dx + '; --dy:' + dy + ';">' + glyph + '</span>';
      }
      burstLayer.innerHTML = html;
      document.body.appendChild(burstLayer);
      setTimeout(function() {
        if (burstLayer.parentNode) burstLayer.parentNode.removeChild(burstLayer);
      }, 1350);
    }

    window.toggleTheme = toggleTheme;
    function toggleTheme() {
      var light = document.body.classList.toggle('theme-light');
      syncThemeSidebarLabels();
      try { localStorage.setItem('backoffice-theme', light ? 'light' : 'dark'); } catch(e) {}
    }

    function initTheme() {
      try {
        if (localStorage.getItem('backoffice-theme') === 'light') {
          document.body.classList.add('theme-light');
        }
        if (localStorage.getItem('backoffice-xmas-theme') === '1') {
          document.body.classList.add('theme-christmas');
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() { syncThemeSidebarLabels(); renderChristmasSnow(true); });
          } else {
            syncThemeSidebarLabels();
            renderChristmasSnow(true);
          }
        } else {
          syncThemeSidebarLabels();
        }
      } catch(e) {}
    }
    initTheme();

    function switchMainTab(tab) {
      document.getElementById('viewPaneQueue').style.display = tab === 'queue' ? 'block' : 'none';
      document.getElementById('viewPaneRecords').style.display = tab === 'records' ? 'block' : 'none';
      document.getElementById('viewPaneReport').style.display = tab === 'report' ? 'block' : 'none';
      var projectionPane = document.getElementById('viewPaneProjection'); if (projectionPane) projectionPane.style.display = tab === 'projection' ? 'block' : 'none';
      ['Queue','Records','Report','Projection'].forEach(function(key) {
        var button = document.getElementById('btnTab' + key);
        if (button) button.classList.toggle('active', (key === 'Queue' && tab === 'queue') || (key === 'Records' && tab === 'records') || (key === 'Report' && tab === 'report') || (key === 'Projection' && tab === 'projection'));
      });
      var actions = document.getElementById('operationalTopbarActions');
      if (actions) actions.style.display = 'flex';
      var centerCta = document.getElementById('topbarCenterNewDemand');
      if (centerCta) centerCta.style.display = tab === 'queue' ? 'flex' : 'none';
      if (tab === 'report') renderSlaReport();
      if (tab === 'projection') renderSlaProjection();
    }

    function toggleOverdueFilter() {
      filterOnlyOverdue = !filterOnlyOverdue;
      var box = document.getElementById('kpiOverdueBox');
      if (box) {
        if (filterOnlyOverdue) box.classList.add('active-kpi');
        else box.classList.remove('active-kpi');
      }
      renderAll();
    }


    var openSortMode = 'oldest';
    function toggleOpenSortMode() {
      openSortMode = openSortMode === 'oldest' ? 'newest' : 'oldest';
      var btn = document.getElementById('openSortToggle');
      if (btn) {
        btn.innerText = openSortMode === 'oldest' ? '↑ Mais antigas' : '↓ Mais recentes';
        btn.setAttribute('aria-label', openSortMode === 'oldest' ? 'Ordenar demandas mais antigas primeiro' : 'Ordenar demandas mais recentes primeiro');
      }
      renderAll();
    }

    function toggleAdvancedFilters() {
      var panel = document.getElementById('advancedFiltersPanel');
      var button = document.getElementById('advancedFiltersToggle');
      if (!panel || !button) return;
      var opening = panel.style.display === 'none' || !panel.style.display;
      panel.style.display = opening ? 'flex' : 'none';
      button.setAttribute('aria-expanded', opening ? 'true' : 'false');
      button.innerHTML = opening ? 'Mais filtros <span>⌃</span>' : 'Mais filtros <span>⌄</span>';
    }

    function clearFilters() {
      filterOnlyOverdue = false;
      var box = document.getElementById('kpiOverdueBox');
      if (box) box.classList.remove('active-kpi');
      syncMonthFilterDropdown();
      var curMKey = getCurrentMonthKey(); var fms = document.getElementById('filterMonthSelect'); if (fms) { fms.value = curMKey; }
      if (document.getElementById('filterAgentSelect')) document.getElementById('filterAgentSelect').value = '';
      if (document.getElementById('filterProductSelect')) document.getElementById('filterProductSelect').value = '';
      if (document.getElementById('filterServiceSelect')) document.getElementById('filterServiceSelect').value = '';
      if (document.getElementById('filterThirdSelect')) document.getElementById('filterThirdSelect').value = '';
      if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
      openSortMode = 'oldest';
      var sortButton = document.getElementById('openSortToggle');
      if (sortButton) sortButton.innerText = '↑ Mais antigas';
      renderAll();
    }


    var recordsSortCol = 'endDate';
    var recordsSortDir = 'desc';

    function updateRecordsSortArrows() {
      var cols = ['startDate', 'endDate', 'client', 'solicitacao', 'terceiro', 'product', 'durationDays', 'historicalAvg', 'officialSla', 'operator'];
      cols.forEach(function(c) {
        var el = document.getElementById('sortArrow_' + c);
        if (!el) return;
        if (c === recordsSortCol) {
          el.textContent = recordsSortDir === 'asc' ? '↑' : '↓';
          el.classList.add('active-sort');
        } else {
          el.textContent = '⇅';
          el.classList.remove('active-sort');
        }
      });
    }

    function toggleRecordsSort(col) {
      if (recordsSortCol === col) {
        recordsSortDir = recordsSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        recordsSortCol = col;
        recordsSortDir = (col === 'startDate' || col === 'endDate' || col === 'durationDays' || col === 'historicalAvg' || col === 'officialSla') ? 'desc' : 'asc';
      }
      updateRecordsSortArrows();
      renderAll();
    }

    function clearRecordsFilters() {
      ['recordsSearch','recordsProduct','recordsService','recordsThird','recordsAgent','recordsFrom','recordsTo'].forEach(function(id) { var el=document.getElementById(id); if(el) el.value=''; });
      recordsSortCol = 'endDate';
      recordsSortDir = 'desc';
      updateRecordsSortArrows();
      renderAll();
    }

    function exportArchivedCSV() {
      var archived = allTickets.filter(function(t) { return t.status === 'Concluído'; });
      if (archived.length === 0) {
        showToast("Não existem demandas finalizadas para exportar.", true);
        return;
      }
      var headers = ['Mês', 'Data Registro', 'Data Conclusão', 'Cliente', 'Produto', 'Solicitação', 'Terceiro', 'Casa DAF', 'SLA Final (Dias)', 'Agente'];
      var rows = [headers.join(';')];
      archived.forEach(function(t) {
        rows.push([ t.mes, t.startDate, t.endDate || formatOnlyDateBR(t.returnDate), '"' + (t.client || '') + '"', t.product, t.solicitacao, '"' + (t.terceiro || '') + '"', '"' + (t.dafRede || '') + '"', t.durationDays !== null ? t.durationDays : '', t.operator ].join(';'));
      });
      var blob = new Blob(["\uFEFF" + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = "Demandas_Finalizadas_TruckPag.csv";
      a.click();
      showToast("Arquivo CSV exportado com sucesso!");
    }

    // =========================================================================
    // RENDERIZAÇÃO: KPIS, COLUNAS E TABELA
    // =========================================================================
    function renderAll() {
      syncMonthFilterDropdown();
      var monthVal = document.getElementById('filterMonthSelect') ? document.getElementById('filterMonthSelect').value : getCurrentMonthKey();
      var agent = document.getElementById('filterAgentSelect') ? document.getElementById('filterAgentSelect').value : '';
      var prod = document.getElementById('filterProductSelect') ? document.getElementById('filterProductSelect').value : '';
      var serv = document.getElementById('filterServiceSelect') ? document.getElementById('filterServiceSelect').value : '';
      var third = document.getElementById('filterThirdSelect') ? document.getElementById('filterThirdSelect').value : '';
      var search = document.getElementById('searchInput') ? (document.getElementById('searchInput').value || '').toLowerCase().trim() : '';

      var th = document.getElementById('thMonthOrDate');
      if (th) th.innerText = monthVal ? 'Data de Registro' : 'Mês / Data';

      function matchFilters(t) {
        var m = normalizeMes(t.mes);
        if (monthVal && m !== monthVal) return false;
        if (agent && t.operator !== agent) return false;
        if (prod && normalizeProduct(t.product) !== prod) return false;
        if (serv && getDisplaySolicitation(t) !== serv && t.solicitacao !== serv) return false;
        if (third && getTicketThird(t) !== third) return false;
        if (search) {
          var s = (String(t.client || "") + " " + String(t.contact || "") + " " + String(t.solicitacao || "") + " " + String(getTicketThird(t) || "") + " " + String(t.dafRede || "") + " " + String(t.description || "")).toLowerCase();
          if (s.indexOf(search) === -1) return false;
        }
        return true;
      }

      var filteredTickets = allTickets.filter(matchFilters);

      var allOpen = filteredTickets.filter(function(t) { return t.status === 'Em andamento'; });
      var urgentCount = 0;
      allOpen.forEach(function(t) {
        var officialDeadline = getOfficialDeadline(t);
        var manualReturn = t.solicitacao === 'Isenção' && t.returnDate && t.returnDate !== 'A definir';
        var target = officialDeadline || (manualReturn ? t.returnDate : '');
        if (target && (manualReturn ? isManualReturnPastDue(target) : getRemainingTime(target).isUrgent)) urgentCount++;
      });
      var onTimeCount = allOpen.filter(function(t) {
        var due = getOfficialDeadline(t);
        var manualReturn = t.solicitacao === 'Isenção' && t.returnDate && t.returnDate !== 'A definir';
        var target = due || (manualReturn ? t.returnDate : '');
        return !!target && (manualReturn ? !isManualReturnPastDue(target) : !getRemainingTime(target).isUrgent);
      }).length;

      var allDone = filteredTickets.filter(function(t) { return t.status === 'Concluído' && t.durationDays !== null; });

      if (document.getElementById('kpiTotalOpen')) document.getElementById('kpiTotalOpen').innerText = allOpen.length;
      if (document.getElementById('kpiOnTime')) document.getElementById('kpiOnTime').innerText = onTimeCount;
      if (document.getElementById('kpiOverdue')) document.getElementById('kpiOverdue').innerText = urgentCount;
      if (document.getElementById('kpiOverdueSub')) {
        document.getElementById('kpiOverdueSub').innerText = filterOnlyOverdue ? "Ativo" : "Filtrar";
      }
      if (document.getElementById('kpiFinalizedMonth')) document.getElementById('kpiFinalizedMonth').innerText = allDone.length;

      var inProg = allOpen.filter(function(t) {
        var officialDeadline = getOfficialDeadline(t);
        var manualReturn = t.solicitacao === 'Isenção' && t.returnDate && t.returnDate !== 'A definir';
        var target = officialDeadline || (manualReturn ? t.returnDate : '');
        if (filterOnlyOverdue && (!target || !(manualReturn ? isManualReturnPastDue(target) : getRemainingTime(target).isUrgent))) return false;
        return true;
      });

      var lbl = document.getElementById('inProgressCountLabel');
      if (lbl) lbl.innerText = '';

      function getQueuePartnerColumnKey(ticket) {
        var raw = String(getTicketThird(ticket) || '').trim().toLowerCase();
        if (raw === 'movemais' || raw === 'move mais') return 'MoveMais';
        if (raw === 't.i' || raw === 'ti') return 'T.I';
        if (raw === 'financeiro') return 'Financeiro';
        return 'Outros';
      }

      var moveMaisTickets = inProg.filter(function(t) { return getQueuePartnerColumnKey(t) === 'MoveMais'; });
      var tiTickets = inProg.filter(function(t) { return getQueuePartnerColumnKey(t) === 'T.I'; });
      var financeiroTickets = inProg.filter(function(t) { return getQueuePartnerColumnKey(t) === 'Financeiro'; });
      var outrosTickets = inProg.filter(function(t) { return getQueuePartnerColumnKey(t) === 'Outros'; });

      if (document.getElementById('countColMoveMais')) document.getElementById('countColMoveMais').innerText = moveMaisTickets.length;
      if (document.getElementById('countColTI')) document.getElementById('countColTI').innerText = tiTickets.length;
      if (document.getElementById('countColFinanceiro')) document.getElementById('countColFinanceiro').innerText = financeiroTickets.length;
      if (document.getElementById('countColOutros')) document.getElementById('countColOutros').innerText = outrosTickets.length;

      var outrosColWrap = document.getElementById('colWrapperOutros');
      var openGridEl = document.getElementById('openColumnsGrid');
      var hasOutros = outrosTickets.length > 0;
      if (outrosColWrap) outrosColWrap.style.display = hasOutros ? 'flex' : 'none';
      if (openGridEl) openGridEl.classList.toggle('has-four-cols', hasOutros);

      renderPartnerCardsColumn('colCardsMoveMais', moveMaisTickets, false);
      renderPartnerCardsColumn('colCardsTI', tiTickets, false);
      renderPartnerCardsColumn('colCardsFinanceiro', financeiroTickets, false);
      if (hasOutros) {
        renderPartnerCardsColumn('colCardsOutros', outrosTickets, true);
      }

      var finalizedLbl = document.getElementById('finalizedCountLabel');
      if (finalizedLbl) finalizedLbl.innerText = allDone.length + ' demandas finalizadas';

      var recordsAgentSelect = document.getElementById('recordsAgent');
      if (recordsAgentSelect && recordsAgentSelect.options.length <= 1) {
        Array.from(new Set(allTickets.map(function(t){return t.operator;}).filter(Boolean))).sort().forEach(function(op){ var opt=document.createElement('option'); opt.value=op; opt.textContent=op; recordsAgentSelect.appendChild(opt); });
      }
      var tbody = document.getElementById('recordsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '';
      var recSearch = (document.getElementById('recordsSearch')?.value || '').toLowerCase().trim();
      var recProduct = document.getElementById('recordsProduct')?.value || '';
      var recService = document.getElementById('recordsService')?.value || '';
      var recThird = document.getElementById('recordsThird')?.value || '';
      var recAgent = document.getElementById('recordsAgent')?.value || '';
      var recFrom = document.getElementById('recordsFrom')?.value || '';
      var recTo = document.getElementById('recordsTo')?.value || '';
      var recordsDone = allTickets.filter(function(t) {
        if (t.status !== 'Concluído') return false;
        if (recProduct && normalizeProduct(t.product) !== recProduct) return false;
        if (recService && getDisplaySolicitation(t) !== recService) return false;
        if (recThird && getTicketThird(t) !== recThird) return false;
        if (recAgent && (t.operator || '') !== recAgent) return false;
        var d = parseDateBR(t.endDate || t.returnDate || t.startDate);
        if (recFrom && (!d || d < new Date(recFrom + 'T00:00:00'))) return false;
        if (recTo && (!d || d > new Date(recTo + 'T23:59:59'))) return false;
        if (recSearch) {
          var hay = [t.client,t.contact,t.solicitacao,t.product,t.terceiro,t.operator,t.description,t.dafRede].join(' ').toLowerCase();
          if (hay.indexOf(recSearch) === -1) return false;
        }
        return true;
      });
      var histAvgCache = {};
      function getRecordHistAvgNum(rec) {
        var key = getDisplaySolicitation(rec) + '|' + getTicketThird(rec);
        if (histAvgCache[key] !== undefined) return histAvgCache[key];
        var vals = allTickets.filter(function(x) {
          return x.status === 'Concluído' && getDisplaySolicitation(x) === getDisplaySolicitation(rec) && getTicketThird(x) === getTicketThird(rec) && x.durationDays !== null && x.durationDays !== undefined && x.durationDays !== '';
        }).map(function(x) { return Number(x.durationDays); }).filter(function(v) { return isFinite(v) && v >= 0; });
        histAvgCache[key] = vals.length ? (vals.reduce(function(a, b) { return a + b; }, 0) / vals.length) : -1;
        return histAvgCache[key];
      }
      var dirMult = recordsSortDir === 'asc' ? 1 : -1;
      recordsDone.sort(function(a, b) {
        var cmp = 0;
        if (recordsSortCol === 'startDate') {
          var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
          cmp = (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
        } else if (recordsSortCol === 'endDate') {
          var ea = parseDateBR(a.endDate || a.returnDate || a.startDate), eb = parseDateBR(b.endDate || b.returnDate || b.startDate);
          cmp = (ea ? ea.getTime() : 0) - (eb ? eb.getTime() : 0);
        } else if (recordsSortCol === 'client') {
          cmp = String(a.client || '').localeCompare(String(b.client || ''), 'pt-BR');
        } else if (recordsSortCol === 'solicitacao') {
          cmp = getDisplaySolicitation(a).localeCompare(getDisplaySolicitation(b), 'pt-BR');
        } else if (recordsSortCol === 'terceiro') {
          cmp = String(getTicketThird(a) || '').localeCompare(String(getTicketThird(b) || ''), 'pt-BR');
        } else if (recordsSortCol === 'product') {
          cmp = normalizeProduct(a.product).localeCompare(normalizeProduct(b.product), 'pt-BR');
        } else if (recordsSortCol === 'durationDays') {
          var va = (a.durationDays !== null && a.durationDays !== undefined) ? Number(a.durationDays) : -1;
          var vb = (b.durationDays !== null && b.durationDays !== undefined) ? Number(b.durationDays) : -1;
          cmp = va - vb;
        } else if (recordsSortCol === 'historicalAvg') {
          cmp = getRecordHistAvgNum(a) - getRecordHistAvgNum(b);
        } else if (recordsSortCol === 'officialSla') {
          cmp = (getFixedPartnerSla(a.product, a.solicitacao) || -1) - (getFixedPartnerSla(b.product, b.solicitacao) || -1);
        } else if (recordsSortCol === 'operator') {
          cmp = String(a.operator || '').localeCompare(String(b.operator || ''), 'pt-BR');
        }
        return cmp * dirMult;
      });
      updateRecordsSortArrows();
      if (document.getElementById('finalizedCountLabel')) document.getElementById('finalizedCountLabel').innerText = recordsDone.length + ' demandas finalizadas';
      if (recordsDone.length === 0) {
        tbody.innerHTML = '<tr><td colspan="11" style="text-align:center; padding:22px; color:var(--text-subtle);">Nenhuma demanda finalizada para os filtros selecionados.</td></tr>';
        try {
          if (typeof renderSlaReport === 'function') renderSlaReport();
          if (typeof renderSlaProjection === 'function') renderSlaProjection();
        } catch(errBi) {}
        return;
      }

      recordsDone.forEach(function(r) {
        try {
          var tr = document.createElement('tr');
          tr.onclick = function() { openDrawer(r); };
          
          var displayStart = formatDateDisplay(r.startDate);
          var displayEnd = formatDateDisplay(r.endDate || formatOnlyDateBR(r.returnDate) || r.startDate);
          var slaText = r.durationDays !== null ? r.durationDays + 'd' : '-';

          var tdDate = document.createElement('td');
          tdDate.style.cssText = 'font-family:var(--font-mono); font-weight:700; color:var(--text-main);';
          tdDate.textContent = monthVal ? displayStart : r.mes;

          var tdEnd = document.createElement('td');
          tdEnd.style.cssText = 'font-family:var(--font-mono); color:var(--tp-green);';
          tdEnd.textContent = displayEnd;

          var tdClient = document.createElement('td');
          tdClient.style.cssText = 'font-weight:800; color:var(--text-main);';
          tdClient.textContent = r.client || '-';

          var tdSol = document.createElement('td');
          tdSol.style.cssText = 'font-weight:700; color:var(--text-main);';
          tdSol.textContent = getDisplaySolicitation(r);

          var tdTerc = document.createElement('td');
          tdTerc.innerHTML = '<span class="bi-partner-tag">' + escapeHtml(getTicketThird(r) || '-') + '</span>';

          var tdProd = document.createElement('td');
          var prodStr = normalizeProduct(r.product);
          tdProd.innerHTML = '<span class="sla-product-muted">' + escapeHtml(prodStr) + '</span>';

          var tdSla = document.createElement('td');
          tdSla.innerHTML = '<span style="font-family:var(--font-mono); font-size:11px; font-weight:800; color:var(--tp-green); background:var(--tp-green-subtle); padding:2px 7px; border-radius:4px;">✓ ' + escapeHtml(slaText) + '</span>';

          var historical = allTickets.filter(function(x) { return x.status === 'Concluído' && getDisplaySolicitation(x) === getDisplaySolicitation(r) && getTicketThird(x) === getTicketThird(r) && x.durationDays !== null && x.durationDays !== undefined && x.durationDays !== ''; }).map(function(x) { return Number(x.durationDays); }).filter(function(v) { return isFinite(v) && v >= 0; });
          var historicalAvg = historical.length ? historical.reduce(function(a,b) { return a+b; }, 0) / historical.length : null;
          var official = getFixedPartnerSla(r.product, r.solicitacao);
          var tdHistorical = document.createElement('td'); tdHistorical.style.fontFamily = 'var(--font-mono)'; tdHistorical.textContent = historicalAvg === null ? '—' : historicalAvg.toFixed(1).replace('.', ',') + ' dias';
          var tdOfficial = document.createElement('td'); tdOfficial.innerHTML = official ? '<strong style="font-family:var(--font-mono);">' + official + ' dias ' + (r.solicitacao === 'Cobrança fora da TAG' ? 'úteis' : 'corridos') + '</strong>' : '<span style="color: var(--text-muted); font-size: 11px;">Sem prazo</span>';

          var tdOp = document.createElement('td');
          tdOp.style.cssText = 'color:var(--text-muted); font-weight:600;';
          tdOp.textContent = r.operator || '-';

          var tdAct = document.createElement('td');
          tdAct.style.cssText = 'text-align:center; white-space:nowrap;';
          tdAct.onclick = function(e) { e.stopPropagation(); };
          var reopenBtn = document.createElement('button');
          reopenBtn.className = 'btn-row-reopen';
          reopenBtn.innerHTML = 'Reverter';
          reopenBtn.title = 'Reverter para Em Aberto dando continuidade ao SLA';
          reopenBtn.onclick = function(e) { reopenTicketById(e, r.id); };
          var editBtn = document.createElement('button');
          editBtn.className = 'btn-row-edit';
          editBtn.innerHTML = 'Editar';
          editBtn.onclick = function(e) { editTicketById(e, r.id); };
          var delBtn = document.createElement('button');
          delBtn.className = 'btn-row-delete';
          delBtn.textContent = 'Excluir';
          delBtn.onclick = function(e) { deleteTicketById(e, r.id); };
          tdAct.appendChild(reopenBtn);
          tdAct.appendChild(editBtn);
          tdAct.appendChild(delBtn);

          tr.appendChild(tdDate);
          tr.appendChild(tdEnd);
          tr.appendChild(tdClient);
          tr.appendChild(tdSol);
          tr.appendChild(tdTerc);
          tr.appendChild(tdProd);
          tr.appendChild(tdSla);
          tr.appendChild(tdHistorical);
          tr.appendChild(tdOfficial);
          tr.appendChild(tdOp);
          tr.appendChild(tdAct);

          tbody.appendChild(tr);
        } catch(errRow) {
          console.warn("Erro ao renderizar linha finalizada:", errRow);
        }
      });

      try {
        if (typeof renderSlaReport === 'function') renderSlaReport();
        if (typeof renderSlaProjection === 'function') renderSlaProjection();
      } catch(errBi) {
        console.warn("Erro ao atualizar painéis Visão/Projeção:", errBi);
      }
    }

    function getTicketSlaRisk(ticket) {
      var officialDays = getFixedPartnerSla(ticket.product, ticket.solicitacao);
      if (!officialDays) return { mean: 0, elapsedDays: 0, ratio: 0, percent: 0, level: 'risk-unknown', label: '' };
      var start = parseDateBR(ticket.startDate);
      var elapsedDays = start ? (ticket.solicitacao === 'Cobrança fora da TAG' ? countBusinessDays(start, new Date()) : Math.max(0, (Date.now() - start.getTime()) / 86400000)) : 0;
      var ratio = officialDays > 0 ? elapsedDays / officialDays : 0;
      var level = ratio >= 1 ? 'risk-red' : (ratio >= 0.75 ? 'risk-yellow' : 'risk-green');
      var label = level === 'risk-red' ? 'Prazo vencido' : (level === 'risk-yellow' ? 'Próximo do prazo' : 'Dentro do prazo');
      return { mean: officialDays, elapsedDays: elapsedDays, ratio: ratio, percent: Math.min(100, Math.max(0, ratio * 100)), level: level, label: label };
    }

    function getProductVisualMeta(product) {
      var prodNorm = normalizeProduct(product);
      if (prodNorm === 'PEDÁGIO') {
        return { cardClass: 'prod-pedagio', badgeClass: 'badge-ped', label: 'Pedágio' };
      }
      if (prodNorm === 'ABASTECIMENTO') {
        return { cardClass: 'prod-abastecimento', badgeClass: 'badge-aba', label: 'Abastecimento' };
      }
      if (prodNorm === 'MANUTENÇÃO') {
        return { cardClass: 'prod-manutencao', badgeClass: 'badge-man', label: 'Manutenção' };
      }
      return { cardClass: '', badgeClass: '', label: prodNorm || 'Produto' };
    }

    function renderPartnerCardsColumn(containerId, list, showSubPartnerTag) {
      var container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = '';
      if (list.length === 0) {
        container.innerHTML = '<div class="empty-column-state">Nenhuma demanda em aberto para este parceiro.</div>';
        return;
      }
      list = list.slice().sort(function(a, b) {
        var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
        var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
        return openSortMode === 'newest' ? tb - ta : ta - tb;
      });
      list.forEach(function(t) {
        try {
          var elapsed = getElapsedTime(t.startDate);
          var openedAt = formatDateDisplay(t.startDate);
          var partnerDays = getFixedPartnerSla(t.product, t.solicitacao);
          var deadline = getOfficialDeadline(t);
          var deadlineStatus = partnerDays ? getRemainingTime(deadline) : null;
          var risk = getTicketSlaRisk(t);
          var prodMeta = getProductVisualMeta(t.product);
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'progress-card ' + prodMeta.cardClass + ' card-readable';
          card.setAttribute('aria-label', 'Abrir demanda de ' + String(t.client || 'cliente') + ', ' + String(t.solicitacao || 'solicitação'));
          card.onclick = function() { openDrawer(t); };
          var isExemption = t.solicitacao === 'Isenção' && (normalizeProduct(t.product) === 'PEDÁGIO' || normalizeProduct(t.product) === 'ABASTECIMENTO');
          var returnStatus = isExemption ? getRemainingTime(t.returnDate) : null;
          
          var showAlertState = deadlineStatus && (deadlineStatus.class === 'late' || deadlineStatus.class === 'today');
          var deadlineBadgeHtml = showAlertState
            ? '<span class="card-deadline-state ' + deadlineStatus.class + '">' + escapeHtml(deadlineStatus.text) + '</span>'
            : '';
          var returnAlertState = returnStatus && (returnStatus.class === 'late' || returnStatus.class === 'today');
          var returnBadgeHtml = returnAlertState
            ? '<span class="card-deadline-state ' + returnStatus.class + '">' + (returnStatus.text === 'Vence Hoje' ? 'Retorno hoje' : escapeHtml(returnStatus.text)) + '</span>'
            : '';
          var deadlineHtml = partnerDays ?
            '<div class="card-official-strip"><span class="card-official-label">Prazo oficial (' + partnerDays + 'd): <strong>' + escapeHtml(deadline) + '</strong></span>' + deadlineBadgeHtml + '</div>' :
            (isExemption && t.returnDate && t.returnDate !== 'A definir' ? 
            '<div class="card-official-strip card-finance-return"><span class="card-official-label">Retorno Financeiro: <strong>' + escapeHtml(formatDateDisplay(t.returnDate)) + '</strong></span>' + returnBadgeHtml + '</div>' : 
            '<div class="card-no-official-note">Sem prazo definido.</div>');
          
          var riskPill = partnerDays ? '<span class="card-priority-dot ' + risk.level + '"></span>' : '';
          var thirdName = getTicketThird(t);
          var subPartnerHtml = (showSubPartnerTag && thirdName && thirdName !== 'Outros')
            ? '<span class="card-third-badge">' + escapeHtml(thirdName) + '</span>'
            : '';
          var productBadgeHtml = '<span class="badge-product card-prod-pill ' + prodMeta.badgeClass + '">' + escapeHtml(prodMeta.label) + '</span>';
          
          card.innerHTML =
            '<div class="card-readable-head">' + riskPill + '<div class="card-client-title" title="' + escapeHtml(t.client) + '">' + escapeHtml(t.client || 'Sem cliente') + '</div>' + '<span class="card-agent-pill">' + escapeHtml(t.operator || '') + '</span></div>' +
            '<div class="card-readable-service"><span class="card-service-primary">' + escapeHtml(getDisplaySolicitation(t)) + '</span><div class="card-service-meta">' + subPartnerHtml + productBadgeHtml + '</div></div>' +
            '<div class="card-metrics-grid">' +
              '<div class="card-metric"><span class="card-metric-label">Aberto em</span><strong class="card-metric-value">' + escapeHtml(openedAt || 'Não informada') + '</strong></div>' +
              '<div class="card-metric"><span class="card-metric-label">Em aberto</span><strong class="card-metric-value card-elapsed-value">' + escapeHtml(elapsed) + '</strong></div>' +
              deadlineHtml +
            '</div>';

          container.appendChild(card);
        } catch(errCard) { console.warn('Erro ao renderizar card:', errCard); }
      });
    }

    function exportFullBackup() {
      try {
        var backup = { application: 'TruckPag BackOffice', backupVersion: 1, exportedAt: new Date().toISOString(), tickets: allTickets, deletedIds: getDeletedIds(), pendingOperations: getPendingOps() };
        var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = 'truckpag-backup-' + new Date().toISOString().slice(0,10) + '.json';
        document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url);
        showToast('Backup local gerado. Guarde o arquivo em local seguro.');
      } catch (err) { console.error('Falha ao gerar backup:', err); showToast('Não foi possível gerar o backup. Verifique o navegador.', true); }
    }

    function buildCustomerOpeningMessage(ticket) {
      var client = String(ticket.client || 'cliente').trim();
      var sol = getDisplaySolicitation(ticket);
      var third = getTicketThird(ticket);
      var plateMatch = String(ticket.description || '').match(/placa\s*[:=-]?\s*([A-Z0-9-]{6,8})/i);
      var plate = plateMatch ? plateMatch[1].toUpperCase() : '[PLACA]';

      if (sol === 'Cobrança fora da TAG') {
        return 'Olá, ' + client + '!\n\nSua solicitação foi encaminhada à MoveMais para inclusão na TAG das passagens em aberto (placa ' + plate + '). O prazo oficial do parceiro é de até 10 dias úteis.\n\nAssim que houver atualização, retornaremos por este canal.';
      }
      if (sol === 'Contestação') {
        return 'Olá, ' + client + '!\n\nRegistramos sua contestação junto à MoveMais. O prazo oficial de análise do parceiro é de até 30 dias corridos. Manteremos você atualizado assim que recebermos o parecer.';
      }
      if (sol === 'Isenção') {
        var ret = ticket.returnDate && ticket.returnDate !== 'A definir' ? ticket.returnDate : '[DATA DE EMISSÃO]';
        return 'Olá, ' + client + '!\n\nSua solicitação de isenção foi registrada e programada junto ao setor Financeiro para aplicação na emissão do título (prevista para ' + ret + '). Assim que o título for processado, confirmaremos por aqui.';
      }
      if (sol === 'Rastreamento cartão') {
        return 'Olá, ' + client + '!\n\nSolicitamos ao setor de Cadastro o rastreamento do seu cartão. Assim que recebermos o código de postagem/previsão de entrega, compartilharemos com você.';
      }
      if (sol === 'Rastreamento TAG') {
        return 'Olá, ' + client + '!\n\nSolicitamos ao setor Control a verificação e rastreamento da sua TAG. Retornaremos assim que obtivermos o posicionamento.';
      }
      return 'Olá, ' + client + '!\n\nSua solicitação de "' + sol + '" foi direcionada ao setor responsável (' + third + '). Estamos acompanhando o andamento e retornaremos assim que houver uma atualização.';
    }

    function copyCustomerOpeningMessage() {
      var text = document.getElementById('drawerCustomerMessageText');
      if (!text) return;
      var message = text.innerText || text.textContent || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(function() { showToast('Mensagem copiada para a área de transferência!'); }).catch(function() { showToast('Não foi possível copiar automaticamente. Selecione o texto e copie.', true); });
      } else {
        showToast('Seu navegador não permite cópia automática neste contexto. Selecione o texto e copie.', true);
      }
    }

    // =========================================================================
    // DRAWER LATERAL & PRODUTIVIDADE
    // =========================================================================
    function openDrawer(ticket, keepViewMode) {
      if (!ticket) return;
      var latestTicket = allTickets.find(function(x) { return String(x.id).trim() === String(ticket.id).trim(); }) || ticket;
      ticket = latestTicket;
      activeSelectedTicket = ticket;

      if (!keepViewMode) {
        var editForm = document.getElementById('drawerEditForm');
        if (editForm) editForm.style.display = 'none';
        var detailGrid = document.getElementById('drawerDetailGrid');
        if (detailGrid) detailGrid.style.display = 'grid';
        if (typeof syncFromGoogleSheets === 'function' && !isSyncingNow) {
          setTimeout(function() { syncFromGoogleSheets(false); }, 50);
        }
      }

      try {
        var titleEl = document.getElementById('drawerClientTitle');
        if (titleEl) titleEl.innerText = String(ticket.client || "Cliente");
        
        var prodNorm = normalizeProduct(ticket.product);
        var badgeEl = document.getElementById('drawerProductBadge');
        if (badgeEl) {
          badgeEl.innerText = prodNorm;
          badgeEl.className = 'badge-product ' + (prodNorm === 'PEDÁGIO' ? 'badge-ped' : (prodNorm === 'ABASTECIMENTO' ? 'badge-aba' : (prodNorm === 'MANUTENÇÃO' ? 'badge-man' : '')));
        }

        var solBadgeEl = document.getElementById('drawerSolicitationBadge');
        if (solBadgeEl) solBadgeEl.innerText = getDisplaySolicitation(ticket);
        document.getElementById('drawerStatusVal').innerText = String(ticket.status || "-");
        document.getElementById('drawerAgentVal').innerText = String(ticket.operator || "-");
        document.getElementById('drawerThirdVal').innerText = String(getTicketThird(ticket) || '-');
        document.getElementById('drawerDescVal').innerText = String(ticket.description || "Nenhum relato ou informação adicional informada.");
        var customerMessageBox = document.getElementById('drawerCustomerMessageBox');
        var customerMessageText = document.getElementById('drawerCustomerMessageText');
        if (customerMessageBox && customerMessageText) {
          var isTagChargePilot = normalizeProduct(ticket.product) === 'PEDÁGIO' && ticket.solicitacao === 'Cobrança fora da TAG';
          customerMessageText.innerText = buildCustomerOpeningMessage(ticket);
          customerMessageBox.style.display = ticket.status === 'Em andamento' ? 'block' : 'none';
        }

        var phoneDisplay = document.getElementById('drawerPhoneDisplay');
        var rawPhone = ticket.contact !== undefined && ticket.contact !== null ? String(ticket.contact).trim() : "";
        phoneDisplay.innerText = (rawPhone && rawPhone !== "null" && rawPhone !== "undefined") ? rawPhone : "Sem telefone informado";

        var manutTipoCell = document.getElementById('drawerManutTipoCell');
        var manutTipoVal = document.getElementById('drawerManutTipoVal');
        if (manutTipoCell && manutTipoVal) {
          if (prodNorm === 'MANUTENÇÃO') {
            var resolvedTipo = (ticket.manutencaoTipo === 'Estabelecimento' || ticket.dafRede) ? 'SIM (Estabelecimento DAF)' : 'NÃO (Não é DAF)';
            manutTipoCell.style.display = 'block';
            manutTipoVal.innerText = resolvedTipo;
          } else {
            manutTipoCell.style.display = 'none';
          }
        }

        var dafCell = document.getElementById('drawerDafCell');
        var dafVal = document.getElementById('drawerDafVal');
        if (ticket.dafRede) {
          dafCell.style.display = 'block';
          var muniText = ticket.dafMunicipio ? ' (' + ticket.dafMunicipio + ')' : '';
          dafVal.innerText = String(ticket.dafRede) + muniText;
        } else {
          dafCell.style.display = 'none';
        }

        var bitrixCell = document.getElementById('drawerBitrixCell');
        var bitrixLink = document.getElementById('drawerBitrixLink');
        var bitrixLabel = document.getElementById('drawerBitrixLabel');
        var bitrixSolList = ['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG', 'Erro de integração'];
        if (ticket.bitrixLink) {
          bitrixCell.style.display = 'block';
          bitrixLink.href = String(ticket.bitrixLink);
          bitrixLabel.innerText = bitrixSolList.indexOf(ticket.solicitacao) !== -1 ? 'Card Bitrix (T.I)' : 'E-mail / Chamado Externo';
        } else {
          bitrixCell.style.display = 'none';
        }

        var isOpen = (ticket.status === 'Em andamento');
        document.getElementById('btnCompleteTicket').style.display = isOpen ? 'inline-flex' : 'none';
        var btnReopen = document.getElementById('btnReopenTicket');
        if (btnReopen) {
          btnReopen.style.display = !isOpen ? 'inline-flex' : 'none';
          btnReopen.style.alignItems = 'center';
          btnReopen.style.justifyContent = 'center';
        }
        var btnEdit = document.getElementById('btnToggleEdit');
        if (btnEdit) {
          btnEdit.style.display = 'inline-flex';
          btnEdit.style.alignItems = 'center';
          btnEdit.style.justifyContent = 'center';
          btnEdit.style.flex = '0 0 auto';
          btnEdit.innerHTML = 'Editar Demanda';
          btnEdit.classList.toggle('btn-edit-highlight', !isOpen);
        }
        
        var displayStart = formatDateDisplay(ticket.startDate);
        var openedAtNode = document.getElementById('drawerOpenedAt');
        if (openedAtNode) openedAtNode.innerText = displayStart || 'Não informada';
        document.getElementById('step1Time').innerText = displayStart;
        document.getElementById('step2Time').innerText = displayStart;
        document.getElementById('step2Title').innerText = 'Acionado ' + String(getTicketThird(ticket) || 'Terceiro');
        document.getElementById('step2Desc').innerText = normalizeProduct(ticket.product) === 'PEDÁGIO' ? 'Aguardando parecer técnico / laudo de rodovia.' : 'Aguardando validação técnica e retorno do terceiro.';

        var step3 = document.getElementById('step3Container');
        var step3Time = document.getElementById('step3Time');
        var slaHighlight = document.getElementById('slaFinalHighlight');
        var clocksBox = document.getElementById('drawerProgressClocks');

        var cleanRet = formatOnlyDateBR(ticket.returnDate);
        var historicalSlaBox = document.getElementById('drawerHistoricalSla');
        if (historicalSlaBox) {
          var historyStats = calcCurrentSlaStats();
          var dispSol = getDisplaySolicitation(ticket) || 'Outros';
          var dispThird = getTicketThird(ticket) || 'Outros';
          var historyRow = historyStats[dispSol + '|' + dispThird] || historyStats[dispSol] || historyStats[String(ticket.solicitacao || 'Outros')];
          var hasMean = historyRow && Number(historyRow.mean) > 0;
          var historyMean = hasMean ? String(historyRow.mean).replace('.', ',') + ' dias' : 'Sem histórico';
          var partnerDays = getFixedPartnerSla(ticket.product, ticket.solicitacao);
          historicalSlaBox.style.display = (partnerDays || hasMean) ? 'block' : 'none';
          var refBadge = document.getElementById('drawerSlaRefBadge');
          if (refBadge) {
            refBadge.innerText = partnerDays ? 'SLA Oficial + Histórico' : 'Referência histórica';
            refBadge.className = 'sla-ref-badge' + (partnerDays ? ' has-official' : '');
          }
          var historicalSlaValue = document.getElementById('drawerHistoricalSlaValue');
          if (historicalSlaValue) {
            var contextBar =
              '<div class="sla-context-strip">' +
                '<strong>' + escapeHtml(dispSol) + '</strong>' +
                '<span class="bi-partner-tag">' + escapeHtml(dispThird) + '</span>' +
                '<span class="sla-product-muted">' + escapeHtml(normalizeProduct(ticket.product)) + '</span>' +
              '</div>';
            var cardsHtml = '';
            if (partnerDays) {
              var unitLabel = ticket.solicitacao === 'Cobrança fora da TAG' ? 'dias úteis' : 'dias corridos';
              cardsHtml +=
                '<div class="sla-metric-pill official">' +
                  '<span class="sla-pill-kicker">Prazo oficial do parceiro</span>' +
                  '<strong class="sla-pill-num">' + partnerDays + ' ' + unitLabel + '</strong>' +
                  '<span class="sla-pill-note">Regra formal aplicável</span>' +
                '</div>';
            }
            cardsHtml +=
              '<div class="sla-metric-pill historical">' +
                '<span class="sla-pill-kicker">SLA médio (' + escapeHtml(dispSol) + ' • ' + escapeHtml(dispThird) + ')</span>' +
                '<strong class="sla-pill-num">' + escapeHtml(historyMean) + '</strong>' +
                '<span class="sla-pill-note">Referência histórica • não é prazo oficial</span>' +
              '</div>';
            historicalSlaValue.innerHTML = contextBar + '<div class="sla-pills-grid">' + cardsHtml + '</div>';
          }
        }

        if (ticket.status === 'Concluído') {
          step3.style.display = 'block';
          step3Time.innerText = formatDateDisplay(ticket.endDate || cleanRet || ticket.startDate);
          slaHighlight.style.display = 'block';
          var sVal = (ticket.durationDays !== null && ticket.durationDays !== undefined) ? ticket.durationDays : '-';
          slaHighlight.innerText = 'SLA Final do atendimento: ' + sVal + ' dias corridos.';
          clocksBox.style.display = 'none';
        } else {
          step3.style.display = 'none';
          slaHighlight.style.display = 'none';
          clocksBox.style.display = 'block';

          var partnerSlaDays = getFixedPartnerSla(ticket.product, ticket.solicitacao);
          var officialDeadline = getOfficialDeadline(ticket);
          var elapsed = getElapsedTime(ticket.startDate);
          var clockRemEl = document.getElementById('drawerClockRem');
          if (clockRemEl) {
            if (partnerSlaDays) {
              var officialStatus = getRemainingTime(officialDeadline);
              clockRemEl.innerText = officialDeadline + ' · ' + officialStatus.text + ' (' + partnerSlaDays + (ticket.solicitacao === 'Cobrança fora da TAG' ? ' dias úteis)' : ' dias corridos)');
            } else {
              clockRemEl.innerText = 'Não definido';
            }
          }
          var clockElapsedEl = document.getElementById('drawerClockElapsed');
          if (clockElapsedEl) clockElapsedEl.innerText = elapsed;
        }
      } catch (err) {
        console.error("Erro no drawer:", err);
      }
      var drawerOvEl = document.getElementById('drawerOverlay');
      if (drawerOvEl) drawerOvEl.style.display = 'flex';
    }

    function populateSolicitacaoOptions(selectEl, product, selectedValue) {
      var prod = normalizeProduct(product);
      var options = [];
      if (prod === 'PEDÁGIO') {
        options = [
          { v: 'Contestação', l: 'Contestação' },
          { v: 'Erro de integração', l: 'Erro de integração' },
          { v: 'Exceção VPO', l: 'Exceção VPO' },
          { v: 'Correção/Liberação de tela', l: 'Correção/Liberação de tela' },
          { v: 'Rastreamento TAG', l: 'Rastreamento TAG' },
          { v: 'E-mail/IP em supressão', l: 'E-mail/IP em supressão' },
          { v: 'Isenção', l: 'Isenção' },
          { v: 'Cancelamento', l: 'Cancelamento' },
          { v: 'Cobrança fora da TAG', l: 'Cobrança fora da TAG' },
          { v: 'Alterar status da TAG', l: 'Alterar status da TAG' }
        ];
      } else if (prod === 'MANUTENÇÃO') {
        options = [
          { v: 'Layout XML', l: 'Layout XML' },
          { v: 'Correção/Liberação de tela', l: 'Correção/Liberação de tela' },
          { v: 'E-mail/IP em supressão', l: 'E-mail/IP em supressão' }
        ];
      } else {
        options = [
          { v: 'Rastreamento cartão', l: 'Rastreamento cartão' },
          { v: 'Correção/Liberação de tela', l: 'Correção/Liberação de tela' },
          { v: 'E-mail/IP em supressão', l: 'E-mail/IP em supressão' },
          { v: 'Erro de integração', l: 'Erro de integração' }
        ];
      }
      if (selectedValue && !options.some(function(o) { return o.v === selectedValue; })) {
        options.push({ v: selectedValue, l: selectedValue });
      }
      selectEl.innerHTML = options.map(function(o) {
        return '<option value="' + o.v + '">' + o.l + '</option>';
      }).join('');
      if (selectedValue) {
        selectEl.value = selectedValue;
      }
    }

    function onEditDrawerManutTipoChange() {
      var prod = normalizeProduct(document.getElementById('editDrawerProduct').value);
      var tipo = document.getElementById('editDrawerManutTipo').value;
      var dafGroup = document.getElementById('editDrawerDafGroup');
      if (prod === 'MANUTENÇÃO' && tipo === 'Estabelecimento') {
        dafGroup.style.display = 'grid';
      } else {
        dafGroup.style.display = 'none';
        document.getElementById('editDrawerDafRede').value = '';
        document.getElementById('editDrawerDafMuni').innerHTML = '<option value="">Selecione...</option>';
      }
    }

    function onEditDrawerProductChange() {
      var prod = normalizeProduct(document.getElementById('editDrawerProduct').value);
      var solSel = document.getElementById('editDrawerSolicitacao');
      populateSolicitacaoOptions(solSel, prod, null);
      var tipoGroup = document.getElementById('editDrawerManutTipoGroup');
      if (prod === 'MANUTENÇÃO') {
        tipoGroup.style.display = 'block';
        onEditDrawerManutTipoChange();
      } else {
        tipoGroup.style.display = 'none';
        document.getElementById('editDrawerManutTipo').value = '';
        document.getElementById('editDrawerDafGroup').style.display = 'none';
      }
      
      var terceiroSel = document.getElementById('editDrawerTerceiro');
      if (prod === 'PEDÁGIO') terceiroSel.value = 'MoveMais';
      else if (prod === 'MANUTENÇÃO') terceiroSel.value = 'T.I';
      else terceiroSel.value = 'Cadastro';
      
      onEditDrawerSolicitacaoChange();
    }

    function onEditDrawerSolicitacaoChange() {
      var sol = document.getElementById('editDrawerSolicitacao').value;
      var prod = normalizeProduct(document.getElementById('editDrawerProduct').value);
      var linkGroup = document.getElementById('editDrawerLinkGroup');
      var linkLabel = document.getElementById('editDrawerLinkLabel');
      var terceiroSel = document.getElementById('editDrawerTerceiro');
      var descLabel = document.getElementById('editDrawerDescLabel');
      var editReturnInput = document.getElementById('editDrawerReturnDate');
      var fixedDays = getFixedPartnerSla(prod, sol);
      var isManualExemption = sol === 'Isenção' && (prod === 'PEDÁGIO' || prod === 'ABASTECIMENTO');
      if (editReturnInput) {
        var returnLabel = document.getElementById('editDrawerReturnLabel');
        if (returnLabel) returnLabel.innerText = isManualExemption ? 'Retorno agendado ao Financeiro * (um dia antes do fechamento)' : 'Data Prevista Retorno (DD/MM/AAAA)';
        editReturnInput.title = isManualExemption ? 'Agende para um dia antes do fechamento do cliente.' : '';
        editReturnInput.readOnly = !!fixedDays;
        editReturnInput.placeholder = fixedDays ? 'Prazo fixo do parceiro' : (isManualExemption ? 'Obrigatório: retorno ao Financeiro' : 'Opcional: DD/MM/AAAA');
      }

      var bitrixRequiredSols = ['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG', 'Erro de integração'];
      var needsLink = bitrixRequiredSols.indexOf(sol) !== -1 ||
        ['Contestação', 'Isenção', 'Cancelamento', 'Cobrança fora da TAG'].indexOf(sol) !== -1 ||
        (prod === 'PEDÁGIO' && ['Integração API', 'Exceção VPO'].indexOf(sol) !== -1);
      
      if (needsLink) {
        linkGroup.style.display = 'block';
      } else {
        linkGroup.style.display = 'none';
      }

      if (prod === 'MANUTENÇÃO' && sol === 'Outros') {
        descLabel.innerText = 'Descrição detalhada do Assunto * (Obrigatório)';
        descLabel.style.color = '#F59E0B';
      } else {
        descLabel.innerText = 'Informações Complementares / Pareceres';
        descLabel.style.color = 'var(--text-secondary)';
      }

      if (prod === 'PEDÁGIO' && sol === 'Erro de integração') {
        if (terceiroSel.value !== 'MoveMais' && terceiroSel.value !== 'T.I') terceiroSel.value = 'MoveMais';
      } else if (['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG'].indexOf(sol) !== -1 || (prod === 'ABASTECIMENTO' && sol === 'Erro de integração')) {
        terceiroSel.value = 'T.I';
      } else if (prod === 'PEDÁGIO' && sol === 'Rastreamento TAG') {
        terceiroSel.value = 'Control';
      } else if (['Contestação', 'Cancelamento', 'Cobrança fora da TAG', 'Exceção VPO'].indexOf(sol) !== -1) {
        terceiroSel.value = 'MoveMais';
      } else if (sol === 'Isenção') {
        terceiroSel.value = 'Financeiro';
      } else if (sol === 'Rastreamento cartão') {
        terceiroSel.value = 'Cadastro';
      }
      onEditDrawerTerceiroChange();
    }

    function onEditDrawerTerceiroChange() {
      var terceiroSel = document.getElementById('editDrawerTerceiro');
      var linkLabel = document.getElementById('editDrawerLinkLabel');
      var linkInput = document.getElementById('editDrawerLink');
      if (!terceiroSel || !linkLabel || !linkInput) return;
      var isTI = String(terceiroSel.value || '').trim().toUpperCase() === 'T.I';
      if (isTI) {
        linkLabel.innerText = 'Link do Card Bitrix (Obrigatório) *';
        linkInput.type = 'url';
        linkInput.placeholder = 'https://truckpag.bitrix24.com.br/...';
      } else {
        linkLabel.innerText = 'Título do E-mail / Referência (opcional)';
        linkInput.type = 'text';
        linkInput.placeholder = 'Ex.: Contestação passagem placa ABC1D23';
      }
    }

    function onEditDrawerDafChange(selectedMuni) {
      var casa = document.getElementById('editDrawerDafRede').value;
      var muniSel = document.getElementById('editDrawerDafMuni');
      muniSel.innerHTML = '<option value="">Selecione...</option>';
      if (casa && DAF_CASA_MUNICIPALES[casa]) {
        DAF_CASA_MUNICIPALES[casa].forEach(function(m) {
          muniSel.innerHTML += '<option value="' + m + '">' + m + '</option>';
        });
      }
      if (selectedMuni) muniSel.value = selectedMuni;
    }

    function appendTimestampedNote() {
      var ta = document.getElementById('editDrawerDescription');
      var agent = typeof window.v61CleanOperatorName === 'function' ? window.v61CleanOperatorName(getActiveOperator()) : getActiveOperator();
      var now = new Date();
      var stamp = '[' + String(now.getDate()).padStart(2, '0') + '/' + String(now.getMonth() + 1).padStart(2, '0') + '/' + now.getFullYear() + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0') + ' - ' + agent + ']: ';
      var current = ta.value.trim();
      ta.value = current ? (stamp + '\n\n' + current) : stamp;
      ta.focus();
      ta.setSelectionRange(stamp.length, stamp.length);
    }

    function toggleEditDrawerForm() {
      if (!activeSelectedTicket) return;
      var editForm = document.getElementById('drawerEditForm');
      var detailGrid = document.getElementById('drawerDetailGrid');

      var btnEdit = document.getElementById('btnToggleEdit');
      if (editForm.style.display === 'flex') {
        editForm.style.display = 'none';
        detailGrid.style.display = 'grid';
        if (btnEdit) btnEdit.innerHTML = 'Editar Demanda';
      } else {
        if (btnEdit) btnEdit.innerHTML = '✕ Cancelar Edição';
        refreshOperatorDropdowns();
        var prod = normalizeProduct(activeSelectedTicket.product);
        document.getElementById('editDrawerClient').value = activeSelectedTicket.client || "";
        document.getElementById('editDrawerProduct').value = prod;
        populateSolicitacaoOptions(document.getElementById('editDrawerSolicitacao'), prod, (prod === 'MANUTENÇÃO' && activeSelectedTicket.solicitacao === 'Chamado T.I') ? 'Layout XML' : activeSelectedTicket.solicitacao);
        document.getElementById('editDrawerContact').value = activeSelectedTicket.contact || "";
        document.getElementById('editDrawerOperator').value = activeSelectedTicket.operator || getActiveOperator();
        document.getElementById('editDrawerTerceiro').value = activeSelectedTicket.terceiro || "MoveMais";
        var editReturnInput = document.getElementById('editDrawerReturnDate');
        var activeFixedDays = getFixedPartnerSla(prod, activeSelectedTicket.solicitacao);
        editReturnInput.value = activeFixedDays ? getOfficialDeadline(activeSelectedTicket) : formatOnlyDateBR(activeSelectedTicket.returnDate);
        editReturnInput.readOnly = !!activeFixedDays;
        document.getElementById('editDrawerDescription').value = activeSelectedTicket.description || "";
        document.getElementById('editDrawerLink').value = activeSelectedTicket.bitrixLink || "";

        var dafSel = document.getElementById('editDrawerDafRede');
        dafSel.innerHTML = '<option value="">Selecione...</option>';
        Object.keys(DAF_CASA_MUNICIPALES).forEach(function(c) {
          dafSel.innerHTML += '<option value="' + c + '">' + c + '</option>';
        });
        var tipoGroup = document.getElementById('editDrawerManutTipoGroup');
        var tipoSel = document.getElementById('editDrawerManutTipo');
        if (prod === 'MANUTENÇÃO') {
          tipoGroup.style.display = 'block';
          var curTipo = activeSelectedTicket.manutencaoTipo || (activeSelectedTicket.dafRede ? 'Estabelecimento' : 'Cliente');
          tipoSel.value = curTipo;
          if (curTipo === 'Estabelecimento') {
            document.getElementById('editDrawerDafGroup').style.display = 'grid';
            dafSel.value = activeSelectedTicket.dafRede || "";
            onEditDrawerDafChange(activeSelectedTicket.dafMunicipio || "");
          } else {
            document.getElementById('editDrawerDafGroup').style.display = 'none';
          }
        } else {
          tipoGroup.style.display = 'none';
          tipoSel.value = '';
          document.getElementById('editDrawerDafGroup').style.display = 'none';
        }

        onEditDrawerSolicitacaoChange();
        if (prod === 'PEDÁGIO' && activeSelectedTicket.solicitacao === 'Exceção VPO') {
          document.getElementById('editDrawerTerceiro').value = 'MoveMais';
        }
        editForm.style.display = 'flex';
        detailGrid.style.display = 'none';
      }
    }

    function handleSaveDrawerEdit(e) {
      e.preventDefault();
      if (!activeSelectedTicket) return;

      var newClient = document.getElementById('editDrawerClient').value.trim();
      var newProd = normalizeProduct(document.getElementById('editDrawerProduct').value);
      var newSol = document.getElementById('editDrawerSolicitacao').value;
      var newContact = document.getElementById('editDrawerContact').value.trim();
      var newOp = document.getElementById('editDrawerOperator').value;
      var newTerceiro = document.getElementById('editDrawerTerceiro').value;
      var newReturn = formatOnlyDateBR(document.getElementById('editDrawerReturnDate').value.trim());
      var isFinalizedTicket = activeSelectedTicket.status === 'Concluído';
      var fixedEditSla = getFixedPartnerSla(newProd, newSol);
      var manualEditExemption = newSol === 'Isenção' && (newProd === 'PEDÁGIO' || newProd === 'ABASTECIMENTO');
      if (fixedEditSla && !isFinalizedTicket) {
        var openedAtForDeadline = parseDateBR(activeSelectedTicket.startDate) || new Date();
        newReturn = formatOnlyDateBR(formatDateInput(addCalendarDays(openedAtForDeadline, fixedEditSla)));
      }
      if (manualEditExemption && !newReturn && !isFinalizedTicket) {
        showToast('Agende a data obrigatória de retorno ao Financeiro para Isenção.', true);
        return;
      }
      var newDesc = document.getElementById('editDrawerDescription').value.trim();
      var newLink = document.getElementById('editDrawerLink').value.trim();
      var newManutTipo = newProd === 'MANUTENÇÃO' ? document.getElementById('editDrawerManutTipo').value : "";
      if (newProd === 'MANUTENÇÃO' && !newManutTipo) {
        showToast("Informe se o estabelecimento é DAF (SIM ou NÃO).", true);
        return;
      }
      var newDafRede = (newProd === 'MANUTENÇÃO' && newManutTipo === 'Estabelecimento') ? document.getElementById('editDrawerDafRede').value : "";
      var newDafMuni = (newProd === 'MANUTENÇÃO' && newManutTipo === 'Estabelecimento') ? document.getElementById('editDrawerDafMuni').value : "";
      if (newProd === 'MANUTENÇÃO' && newManutTipo === 'Estabelecimento' && (!newDafRede || !newDafMuni)) {
        showToast("Para Estabelecimento DAF, selecione obrigatoriamente a Casa DAF e o Município.", true);
        return;
      }

      var bitrixRequiredSols = ['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG', 'Erro de integração'];
      var needsLink = bitrixRequiredSols.indexOf(newSol) !== -1 ||
        ['Contestação', 'Isenção', 'Cancelamento', 'Cobrança fora da TAG'].indexOf(newSol) !== -1 ||
        (newProd === 'PEDÁGIO' && ['Integração API', 'Exceção VPO'].indexOf(newSol) !== -1);
      if (needsLink && !newLink && activeSelectedTicket.status !== 'Concluído') {
        showToast((String((newTerceiro || "")).trim().toUpperCase() === "T.I") ? "O Link do Card Bitrix é obrigatório." : "O Título do E-mail é obrigatório.", true);
        return;
      }
      if (newProd === 'PEDÁGIO' && newSol === 'Exceção VPO') newTerceiro = 'MoveMais';
      if (newProd === 'MANUTENÇÃO' && newSol === 'Outros' && !newDesc) {
        showToast("A descrição do assunto 'Outros' é obrigatória.", true);
        return;
      }

      var returnChanged = newReturn !== formatOnlyDateBR(activeSelectedTicket.returnDate);

      var updatedTicket = Object.assign({}, activeSelectedTicket, {
        client: newClient || activeSelectedTicket.client,
        product: newProd,
        solicitacao: newSol,
        contact: newContact,
        operator: newOp,
        terceiro: getResponsibleSector(newProd, newSol) || newTerceiro,
        returnDate: newReturn,
        description: newDesc,
        bitrixLink: newLink,
        manutencaoTipo: newManutTipo,
        dafRede: newDafRede,
        dafMunicipio: newDafMuni,
        isAutoReturn: returnChanged ? false : activeSelectedTicket.isAutoReturn,
        updatedAt: new Date().toISOString()
      });

      allTickets = allTickets.map(function(t) { return t.id === updatedTicket.id ? updatedTicket : t; });
      saveStoredTickets();
      sendMutationToSheet("update", updatedTicket, false);
      
      toggleEditDrawerForm();
      openDrawer(updatedTicket);
      renderAll();
      showToast("Alterações salvas e sincronizadas!");
    }

    function closeDrawer(e) {
      if (e.target.id === 'drawerOverlay') closeDrawerDirect();
    }

    function closeDrawerDirect() {
      document.getElementById('drawerOverlay').style.display = 'none';
      activeSelectedTicket = null;
    }

    function copyDrawerPhone() {
      if (!activeSelectedTicket || !activeSelectedTicket.contact) {
        showToast("Sem telefone informado neste card.", true);
        return;
      }
      navigator.clipboard.writeText(String(activeSelectedTicket.contact)).then(function() {
        showToast("Número copiado: " + activeSelectedTicket.contact);
      });
    }

    function completeSelectedTicket() {
      if (!activeSelectedTicket) return;
      var now = new Date();
      var d = String(now.getDate()).padStart(2, '0');
      var m = String(now.getMonth() + 1).padStart(2, '0');
      var y = now.getFullYear();
      var h = String(now.getHours()).padStart(2, '0');
      var min = String(now.getMinutes()).padStart(2, '0');
      var nowStr = d + '/' + m + '/' + y + ' ' + h + ':' + min;

      var start = parseDateBR(activeSelectedTicket.startDate);
      var diffDays = start ? Math.max(0.1, (now - start) / (1000 * 60 * 60 * 24)).toFixed(1) : "1.0";

      var updatedTicket = Object.assign({}, activeSelectedTicket, {
        status: "Concluído",
        endDate: nowStr,
        durationDays: parseFloat(diffDays),
        returnDate: d + '/' + m + '/' + y,
        updatedAt: now.toISOString()
      });

      allTickets = allTickets.map(function(t) { return t.id === updatedTicket.id ? updatedTicket : t; });
      saveStoredTickets();
      sendMutationToSheet("update", updatedTicket, false);
      openDrawer(updatedTicket);
      renderAll();
      showToast("Demanda finalizada (SLA: " + diffDays + " dias)!");
    }

    function reopenTicketObject(ticket) {
      if (!ticket) return;
      var now = new Date();
      var officialDue = getOfficialDeadline(ticket);
      var restoredReturn = officialDue || formatOnlyDateBR(ticket.returnDate) || 'A definir';

      var revertedTicket = Object.assign({}, ticket, {
        status: "Em andamento",
        endDate: "",
        durationDays: null,
        returnDate: restoredReturn,
        updatedAt: now.toISOString()
      });

      allTickets = allTickets.map(function(t) { return t.id === revertedTicket.id ? revertedTicket : t; });
      saveStoredTickets();
      sendMutationToSheet("update", revertedTicket, false);
      renderAll();
      if (activeSelectedTicket && activeSelectedTicket.id === revertedTicket.id) {
        openDrawer(revertedTicket);
      }
      showToast("Demanda revertida para Em Aberto (SLA contínuo desde " + formatDateDisplay(revertedTicket.startDate) + ")!");
    }

    function reopenSelectedTicket() {
      if (!activeSelectedTicket) return;
      reopenTicketObject(activeSelectedTicket);
    }

    function reopenTicketById(e, id) {
      if (e) e.stopPropagation();
      var ticket = allTickets.find(function(t) { return String(t.id).trim() === String(id).trim(); });
      if (!ticket) return;
      reopenTicketObject(ticket);
    }

    function executeDelete(ticket) {
      if (!ticket) return;
      var targetId = String(ticket.id || "").trim();
      if (!targetId) return;

      var delList = getDeletedIds();
      if (delList.indexOf(targetId) === -1) {
        delList.push(targetId);
        saveDeletedIds(delList);
      }

      allTickets = allTickets.filter(function(t) { return String(t.id).trim() !== targetId; });
      saveStoredTickets();
      sendMutationToSheet("delete", ticket, false);
      closeDrawerDirect();
      renderAll();
      showToast("Demanda excluída definitivamente.");
    }

    function deleteSelectedTicket() {
      if (!activeSelectedTicket) return;
      var clientName = activeSelectedTicket.client || "esta demanda";
      if (!confirm("Tem certeza que deseja excluir " + clientName + " definitivamente para toda a equipe?")) {
        return;
      }
      executeDelete(activeSelectedTicket);
    }

    function editTicketById(e, id) {
      if (e) e.stopPropagation();
      var ticket = allTickets.find(function(t) { return String(t.id).trim() === String(id).trim(); });
      if (!ticket) return;
      openDrawer(ticket);
      var editForm = document.getElementById('drawerEditForm');
      if (editForm && editForm.style.display !== 'flex') {
        toggleEditDrawerForm();
      }
    }

    function deleteTicketById(e, id) {
      if (e) e.stopPropagation();
      var ticket = allTickets.find(function(t) { return String(t.id).trim() === String(id).trim(); });
      var clientName = ticket ? ticket.client : "esta demanda";
      if (!confirm("Deseja excluir " + clientName + " definitivamente?")) {
        return;
      }
      if (ticket) executeDelete(ticket);
    }

    // =========================================================================
    // MODAL NOVA DEMANDA
    // =========================================================================
    function openNewModal() {
      document.getElementById('newDemandForm').reset();
      document.getElementById('modalFeedbackText').innerText = '';
      modalAutoReturnFlag = false;
      
      refreshOperatorDropdowns();
      document.getElementById('modalOperatorSelect').value = getActiveOperator();

      var dafSel = document.getElementById('modalDafSelect');
      dafSel.innerHTML = '<option value="">Selecione a Casa DAF...</option>';
      Object.keys(DAF_CASA_MUNICIPALES).forEach(function(casa) {
        dafSel.innerHTML += '<option value="' + casa + '">' + casa + '</option>';
      });

      onModalProductChange();
      document.getElementById('modalOverlay').style.display = 'flex';
    }

    function closeModalDirect(e) {
      if (!e || e.target.id === 'modalOverlay') {
        document.getElementById('modalOverlay').style.display = 'none';
      }
    }

    
    function onModalManutIsDafChange() {
      var isDaf = document.getElementById('modalManutIsDafSelect') ? document.getElementById('modalManutIsDafSelect').value : '';
      var tipoGroup = document.getElementById('modalManutTipoGroup');
      var tipoSel = document.getElementById('modalManutTipoSelect');
      var dafGroup = document.getElementById('modalDafGroup');
      if (isDaf === 'SIM') {
        if (tipoGroup) tipoGroup.style.display = 'block';
      } else {
        if (tipoGroup) tipoGroup.style.display = 'none';
        if (tipoSel) tipoSel.value = '';
        if (dafGroup) dafGroup.style.display = 'none';
      }
      onModalManutTipoChange();
    }

    function onModalManutTipoChange() {
      var prod = normalizeProduct(document.getElementById('modalProductSelect').value);
      var tipo = document.getElementById('modalManutTipoSelect').value;
      var dafGroup = document.getElementById('modalDafGroup');
      var clientLabel = document.getElementById('modalClientLabel');
      var clientInput = document.getElementById('modalClientInput');

      if (prod === 'MANUTENÇÃO' && tipo === 'Estabelecimento') {
        dafGroup.style.display = 'block';
        if (clientLabel) clientLabel.innerText = 'Estabelecimento / Concessionária *';
        if (clientInput) clientInput.placeholder = 'Razão social ou nome do estabelecimento';
      } else {
        dafGroup.style.display = 'none';
        document.getElementById('modalDafSelect').value = '';
        document.getElementById('modalDafMunicipioSelect').innerHTML = '<option value="">Selecione a Casa primeiro...</option>';
        if (clientLabel) clientLabel.innerText = 'Cliente / Transportadora *';
        if (clientInput) clientInput.placeholder = 'Razão social ou nome do cliente';
      }
    }

    function onModalProductChange() {
      var prod = normalizeProduct(document.getElementById('modalProductSelect').value);
      var servSel = document.getElementById('modalServiceSelect');
      var dafGroup = document.getElementById('modalDafGroup');
      var manutTipoGroup = document.getElementById('modalManutTipoGroup');
      var manutTipoSel = document.getElementById('modalManutTipoSelect');
      var terceiroSel = document.getElementById('modalTerceiroSelect');

      populateSolicitacaoOptions(servSel, prod, null);

      var dafProdGrpHide = document.getElementById('modalManutDafProductGroup');
      if (prod !== 'MANUTENÇÃO' && dafProdGrpHide) dafProdGrpHide.style.display = 'none';
      if (prod === 'PEDÁGIO') {
        manutTipoGroup.style.display = 'none';
        manutTipoSel.value = '';
        dafGroup.style.display = 'none';
        terceiroSel.value = 'MoveMais';
      } else if (prod === 'MANUTENÇÃO') {
        var dafProdGrp = document.getElementById('modalManutDafProductGroup');
        var dafProdSel = document.getElementById('modalManutIsDafSelect');
        if (dafProdGrp) dafProdGrp.style.display = 'block';
        if (dafProdSel) dafProdSel.value = '';
        manutTipoGroup.style.display = 'none';
        manutTipoSel.value = '';
        dafGroup.style.display = 'none';
        terceiroSel.value = 'T.I';
      } else {
        manutTipoGroup.style.display = 'none';
        manutTipoSel.value = '';
        dafGroup.style.display = 'none';
        terceiroSel.value = 'Cadastro';
      }
      onModalManutTipoChange();
      onModalServiceChange();
    }

    function onModalDafCasaChange() {
      var casa = document.getElementById('modalDafSelect').value;
      var muniSel = document.getElementById('modalDafMunicipioSelect');
      muniSel.innerHTML = '<option value="">Selecione o Município...</option>';
      if (casa && DAF_CASA_MUNICIPALES[casa]) {
        DAF_CASA_MUNICIPALES[casa].forEach(function(muni) {
          muniSel.innerHTML += '<option value="' + muni + '">' + muni + '</option>';
        });
      }
    }

    function addCalendarDays(baseDate, days) {
      var result = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
      result.setDate(result.getDate() + days);
      return result;
    }

    function formatDateInput(date) {
      return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    }

    function getFixedPartnerSla(product, service) {
      if (normalizeProduct(product) !== 'PEDÁGIO') return 0;
      if (service === 'Cobrança fora da TAG') return 10;
      if (service === 'Contestação') return 30;
      return 0;
    }

    function getEasterSunday(year) {
      var a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;
      return new Date(year,month-1,day);
    }
    function isBrazilNationalHoliday(date) {
      var y=date.getFullYear(), m=date.getMonth()+1, d=date.getDate();
      var fixed=['1-1','4-21','5-1','9-7','10-12','11-2','11-15','11-20','12-25'];
      if (fixed.indexOf(m+'-'+d)!==-1) return true;
      var easter=getEasterSunday(y), goodFriday=new Date(easter); goodFriday.setDate(easter.getDate()-2);
      return date.getFullYear()===goodFriday.getFullYear() && date.getMonth()===goodFriday.getMonth() && date.getDate()===goodFriday.getDate();
    }
    function addBusinessDays(baseDate, days) {
      var result = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
      var added = 0;
      while (added < days) { result.setDate(result.getDate() + 1); var weekday = result.getDay(); if (weekday !== 0 && weekday !== 6 && !isBrazilNationalHoliday(result)) added++; }
      return result;
    }
    function countBusinessDays(fromDate, toDate) {
      if (!fromDate || !toDate || toDate <= fromDate) return 0;
      var cursor = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
      var end = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()); var count = 0;
      while (cursor < end) { cursor.setDate(cursor.getDate() + 1); var day = cursor.getDay(); if (day !== 0 && day !== 6 && !isBrazilNationalHoliday(cursor)) count++; }
      return count;
    }
    function getOfficialDeadline(ticket) {
      var days = getFixedPartnerSla(ticket.product, ticket.solicitacao);
      var start = parseDateBR(ticket.startDate);
      if (!days || !start) return '';
      var due = ticket.solicitacao === 'Cobrança fora da TAG' ? addBusinessDays(start, days) : addCalendarDays(start, days);
      return formatOnlyDateBR(formatDateInput(due));
    }

    function getResponsibleSector(product, service) {
      var p = normalizeProduct(product);
      if (service === 'Isenção') return 'Financeiro';
      if (['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG'].indexOf(service) !== -1) return 'T.I';
      if (p === 'PEDÁGIO' && service === 'Rastreamento TAG') return 'Control';
      if (p === 'PEDÁGIO' && ['Cancelamento', 'Exceção VPO'].indexOf(service) !== -1) return 'MoveMais';
      if (p === 'PEDÁGIO' && service === 'Erro de integração') return ''; // Permite escolher entre MoveMais e T.I
      if (p === 'ABASTECIMENTO' && service === 'Erro de integração') return 'T.I';
      if (service === 'Rastreamento cartão') return 'Cadastro';
      return '';
    }

    function getDisplaySolicitation(ticket) {
      if (typeof normalizeSolicitacaoV32 === 'function') {
        return normalizeSolicitacaoV32(ticket.product, ticket.solicitacao, ticket.description, ticket.terceiro);
      }
      return String(ticket.solicitacao || 'Solicitação não informada');
    }

    function getTicketThird(ticket) {
      return getResponsibleSector(ticket.product, ticket.solicitacao) || ticket.terceiro || 'Outros';
    }

    function onModalTerceiroChange() {
      var terceiroSel = document.getElementById('modalTerceiroSelect');
      var linkLabel = document.getElementById('modalLinkLabel');
      var linkInput = document.getElementById('modalLinkInput');
      if (!terceiroSel || !linkLabel || !linkInput) return;
      var isTI = String(terceiroSel.value || '').trim().toUpperCase() === 'T.I';
      if (isTI) {
        linkLabel.innerText = 'Link do Card Bitrix (Obrigatório) *';
        linkInput.type = 'url';
        linkInput.placeholder = 'https://truckpag.bitrix24.com.br/...';
      } else {
        linkLabel.innerText = 'Título do E-mail / Referência (opcional)';
        linkInput.type = 'text';
        linkInput.placeholder = 'Ex.: E-mail de contestação / erro de integração...';
      }
    }

    function onModalServiceChange() {
      var serv = document.getElementById('modalServiceSelect').value;
      var prod = normalizeProduct(document.getElementById('modalProductSelect').value);
      var linkGroup = document.getElementById('modalLinkGroup');
      var linkLabel = document.getElementById('modalLinkLabel');
      var descLabel = document.getElementById('modalDescLabel');
      var terceiroSel = document.getElementById('modalTerceiroSelect');
      var returnInput = document.getElementById('modalReturnDateInput');
      var returnLabel = document.getElementById('modalReturnDateLabel');
      var calcButton = document.getElementById('btnCalculateReturnDate');
      var feedback = document.getElementById('modalFeedbackText');
      var fixedDays = getFixedPartnerSla(prod, serv);
      var isManualExemption = serv === 'Isenção' && (prod === 'PEDÁGIO' || prod === 'ABASTECIMENTO');

      var bitrixRequiredSols = ['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG', 'Erro de integração'];
      var needsLink = bitrixRequiredSols.indexOf(serv) !== -1 ||
        ['Contestação', 'Isenção', 'Cancelamento', 'Cobrança fora da TAG'].indexOf(serv) !== -1 ||
        (prod === 'PEDÁGIO' && ['Integração API', 'Exceção VPO'].indexOf(serv) !== -1);

      linkGroup.style.display = needsLink ? 'block' : 'none';

      if (prod === 'MANUTENÇÃO' && serv === 'Outros') {
        descLabel.innerText = 'Descrição detalhada do Assunto * (Obrigatório)';
        descLabel.style.color = '#F59E0B';
      } else {
        descLabel.innerText = 'Informações Complementares / Ocorrência no IP';
        descLabel.style.color = 'var(--text-secondary)';
      }

      if (prod === 'PEDÁGIO' && serv === 'Erro de integração') {
        if (terceiroSel.value !== 'MoveMais' && terceiroSel.value !== 'T.I') terceiroSel.value = 'MoveMais';
      } else if (['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG'].indexOf(serv) !== -1 || (prod === 'ABASTECIMENTO' && serv === 'Erro de integração')) {
        terceiroSel.value = 'T.I';
      } else if (prod === 'PEDÁGIO' && serv === 'Rastreamento TAG') {
        terceiroSel.value = 'Control';
      } else if (['Contestação', 'Cancelamento', 'Cobrança fora da TAG', 'Exceção VPO'].indexOf(serv) !== -1) {
        terceiroSel.value = 'MoveMais';
      } else if (serv === 'Isenção') {
        terceiroSel.value = 'Financeiro';
      } else if (serv === 'Rastreamento cartão') {
        terceiroSel.value = 'Cadastro';
      }
      onModalTerceiroChange();

      returnInput.required = !!fixedDays || isManualExemption;
      returnInput.readOnly = !!fixedDays;
      returnInput.disabled = false;
      calcButton.style.display = 'none';
      returnLabel.innerText = fixedDays ? 'Data de retorno (prazo fixo do parceiro) *' :
        (isManualExemption ? 'Retorno agendado ao Financeiro *' : 'Data para Retorno ao Cliente (opcional)');

      if (fixedDays) {
        returnInput.value = formatDateInput(serv === 'Cobrança fora da TAG' ? addBusinessDays(new Date(), fixedDays) : addCalendarDays(new Date(), fixedDays));
        modalAutoReturnFlag = true;
        feedback.innerText = 'Prazo definido pelo parceiro: ' + fixedDays + (serv === 'Cobrança fora da TAG' ? ' dias úteis. Data calculada automaticamente e não editável.' : ' dias corridos. Data calculada automaticamente e não editável.');
      } else {
        returnInput.value = '';
        modalAutoReturnFlag = false;
        feedback.innerText = isManualExemption ? 'Retorno destinado ao Financeiro: agende para um dia antes do fechamento do cliente.' : '';
      }
    }

    function markManualReturnDate() {
      modalAutoReturnFlag = false;
      var feedback = document.getElementById('modalFeedbackText');
      if (feedback) feedback.innerText = 'Data de retorno informada manualmente pelo operador.';
    }

    function calculateModalReturnDate() {
      onModalServiceChange();
    }

    function handleSaveDemandForm(e) {
      e.preventDefault();
      var f = e.target;
      var prod = normalizeProduct(document.getElementById('modalProductSelect').value);
      var serv = document.getElementById('modalServiceSelect').value;
      var linkVal = document.getElementById('modalLinkInput').value.trim();

      var manutTipoVal = prod === 'MANUTENÇÃO' ? (f.manutencaoTipo ? f.manutencaoTipo.value : '') : '';
      if (prod === 'MANUTENÇÃO') {
        if (!manutTipoVal) {
          showToast("Informe se o estabelecimento é DAF (SIM ou NÃO).", true);
          return;
        }
        if (manutTipoVal === 'Estabelecimento' && (!f.dafRede.value || !f.dafMunicipio.value)) {
          showToast("Para Estabelecimento DAF, selecione obrigatoriamente a Casa DAF e o Município.", true);
          return;
        }
      }

      var bitrixRequiredSols = ['Layout XML', 'Correção/Liberação de tela', 'E-mail/IP em supressão', 'Alterar status da TAG', 'Erro de integração'];
      var needsLink = bitrixRequiredSols.indexOf(serv) !== -1 ||
        ['Contestação', 'Isenção', 'Cancelamento', 'Cobrança fora da TAG'].indexOf(serv) !== -1 ||
        (prod === 'PEDÁGIO' && ['Integração API', 'Exceção VPO'].indexOf(serv) !== -1);
      if (needsLink && !linkVal) {
        showToast((String((f.terceiro && f.terceiro.value || "")).trim().toUpperCase() === "T.I") ? "O Link do Card Bitrix é obrigatório." : "O Título do E-mail é obrigatório.", true);
        return;
      }
      if (prod === 'MANUTENÇÃO' && serv === 'Outros' && !f.desc.value.trim()) {
        showToast("A descrição do assunto 'Outros' é obrigatória.", true);
        return;
      }

      var now = new Date();
      var d = String(now.getDate()).padStart(2, '0');
      var m = String(now.getMonth() + 1).padStart(2, '0');
      var y = now.getFullYear();
      var h = String(now.getHours()).padStart(2, '0');
      var min = String(now.getMinutes()).padStart(2, '0');

      var rawReturn = f.returnDate.value;
      var fixedSlaDays = getFixedPartnerSla(prod, serv);
      var isManualExemption = serv === 'Isenção' && (prod === 'PEDÁGIO' || prod === 'ABASTECIMENTO');
      if ((fixedSlaDays || isManualExemption) && !rawReturn) {
        showToast('Informe a data obrigatória de retorno desta solicitação.', true);
        return;
      }
      if (fixedSlaDays) rawReturn = formatDateInput(serv === 'Cobrança fora da TAG' ? addBusinessDays(now, fixedSlaDays) : addCalendarDays(now, fixedSlaDays));
      var formattedReturn = formatOnlyDateBR(rawReturn) || 'A definir';
      var uniqueId = "REC-" + String(Date.now()).slice(-6) + "-" + Math.floor(100 + Math.random() * 900);

      var newRec = {
        id: uniqueId,
        mes: m + "-" + y,
        operator: f.operator.value,
        product: prod,
        client: f.client.value.trim(),
        contact: f.contact.value.trim(),
        solicitacao: serv,
        terceiro: getResponsibleSector(prod, serv) || f.terceiro.value,
        bitrixLink: linkVal,
        manutencaoTipo: manutTipoVal,
        dafRede: (prod === 'MANUTENÇÃO' && manutTipoVal === 'Estabelecimento') ? f.dafRede.value : "",
        dafMunicipio: (prod === 'MANUTENÇÃO' && manutTipoVal === 'Estabelecimento') ? f.dafMunicipio.value : "",
        status: "Em andamento",
        startDate: d + '/' + m + '/' + y + ' ' + h + ':' + min,
        endDate: "",
        durationDays: null,
        returnDate: formattedReturn,
        isAutoReturn: modalAutoReturnFlag,
        description: f.desc.value.trim(),
        updatedAt: now.toISOString()
      };

      allTickets.unshift(newRec);
      saveStoredTickets();
      sendMutationToSheet("create", newRec, false);

      document.getElementById('modalOverlay').style.display = 'none';
      renderAll();
      openDrawer(newRec);
      showToast("Nova demanda planilhada com sucesso!");
    }

    // =========================================================================
    // VISÃO GERENCIAL & PROJEÇÃO
    // =========================================================================
    var biFilterProduct = '';
    var biFilterThird = '';
    var biFilterPartnerType = '';
    var biFilterFrom = '';
    var biFilterTo = '';
    function getPartnerType(partnerName) {
      var p = String(partnerName || '').trim();
      if (p === 'MoveMais' || p === 'ConnectCar' || p === 'Conect') return 'Externo';
      return 'Interno';
    }
    function getBiFilteredTickets(status) {
      return allTickets.filter(function(t) {
        if (status && t.status !== status) return false;
        var third = getTicketThird(t) || 'Outros';
        if (biFilterProduct && normalizeProduct(t.product) !== biFilterProduct) return false;
        if (biFilterThird && third !== biFilterThird) return false;
        if (biFilterPartnerType && getPartnerType(third) !== biFilterPartnerType) return false;
        if (status === 'Concluído' && (biFilterFrom || biFilterTo)) {
          var d = parseDateBR(t.endDate || t.returnDate || t.startDate);
          if (biFilterFrom && (!d || d < new Date(biFilterFrom + 'T00:00:00'))) return false;
          if (biFilterTo && (!d || d > new Date(biFilterTo + 'T23:59:59'))) return false;
        }
        return true;
      });
    }
    function applyBiFilters() {
      biFilterProduct = document.getElementById('biFilterProduct') ? document.getElementById('biFilterProduct').value : '';
      biFilterThird = document.getElementById('biFilterThird') ? document.getElementById('biFilterThird').value : '';
      biFilterPartnerType = document.getElementById('biFilterPartnerType') ? document.getElementById('biFilterPartnerType').value : '';
      biFilterFrom = document.getElementById('biDateFrom') ? document.getElementById('biDateFrom').value : '';
      biFilterTo = document.getElementById('biDateTo') ? document.getElementById('biDateTo').value : '';
      renderSlaReport();
    }
    function clearBiFilters() {
      ['biFilterProduct','biFilterThird','biFilterPartnerType','biDateFrom','biDateTo'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});
      applyBiFilters();
    }
    function formatBiDays(value) { return value === null || !isFinite(value) ? '—' : value.toFixed(1).replace('.', ',') + ' dias'; }
    function biAverage(items) {
      var vals=items.filter(function(t){return t.solicitacao !== 'Isenção' && t.durationDays!==null && t.durationDays!==undefined && t.durationDays!=='';}).map(function(t){return Number(t.durationDays);}).filter(function(v){return isFinite(v) && v >= 0;});
      return vals.length ? vals.reduce(function(a,b){return a+b;},0)/vals.length : null;
    }
    function biOfficialDays(product, service) {
      var p=normalizeProduct(product), s=String(service||'');
      if (p==='PEDÁGIO' && s==='Contestação') return 30;
      if (p==='PEDÁGIO' && (s==='Cobrança fora da TAG' || s.indexOf('fora da TAG') !== -1)) return 10;
      return null;
    }
    function renderBiBars(container, rows, labelKey, valueKey, colorClass) {
      if (!container) return;
      var max = Math.max(1, ...rows.map(function(r) { return r[valueKey]; }));
      container.innerHTML = rows.length ? rows.map(function(r) {
        return '<div class="bi-bar-row"><span class="bi-bar-label">' + escapeHtml(r[labelKey]) + '</span><div class="bi-bar-track"><div class="bi-bar-fill ' + colorClass + '" style="width:' + Math.max(2, r[valueKey] / max * 100) + '%"></div></div><strong class="bi-bar-value">' + r[valueKey] + '</strong></div>';
      }).join('') : '<div class="bi-empty">Sem dados para os filtros selecionados.</div>';
    }
    function selectBiPartner(name) {
      biFilterThird = (biFilterThird === name) ? '' : name;
      var el = document.getElementById('biFilterThird');
      if (el) el.value = biFilterThird;
      renderSlaReport();
    }
    function selectBiPartnerType(typeName) {
      biFilterPartnerType = (biFilterPartnerType === typeName) ? '' : typeName;
      var el = document.getElementById('biFilterPartnerType');
      if (el) el.value = biFilterPartnerType;
      renderSlaReport();
    }
    function exportProjectionCSV() {
      var open = allTickets.filter(function(t) { return t.status === 'Em andamento'; });
      if (open.length === 0) {
        showToast('Nenhuma demanda em aberto na projeção.', true);
        return;
      }
      var headers = ['Mês Origem', 'Data Abertura', 'Cliente', 'Produto', 'Solicitação', 'Parceiro', 'Retorno / Prazo', 'Agente'];
      var lines = [headers.join(';')];
      open.forEach(function(t) {
        var prazo = getOfficialDeadline(t) || formatOnlyDateBR(t.returnDate) || 'A definir';
        lines.push([
          normalizeMes(t.mes),
          formatDateDisplay(t.startDate),
          '"' + String(t.client || '').replace(/\x22/g, '""') + '"',
          normalizeProduct(t.product),
          '"' + String(getDisplaySolicitation(t) || '').replace(/\x22/g, '""') + '"',
          '"' + String(getTicketThird(t) || '').replace(/\x22/g, '""') + '"',
          prazo,
          '"' + String(t.operator || '').replace(/\x22/g, '""') + '"'
        ].join(';'));
      });
      var blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Projecao_Fila_TruckPag_' + getCurrentMonthKey() + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);
      showToast('Projeção exportada com sucesso!');
    }

    function renderSlaProjection() {
      var tbody=document.getElementById('projectionBody'), chart=document.getElementById('projectionVolumeChart'), serviceChart=document.getElementById('projectionServiceChart');
      if(!tbody)return;
      var open=allTickets.filter(function(t){ return t.status === 'Em andamento'; }), groups={}, partners={}, services={};
      open.forEach(function(t){var third=getTicketThird(t)||'Outros', product=normalizeProduct(t.product)||'Não informado', service=getDisplaySolicitation(t)||'Outros', key=third+'|'+service+'|'+product; if(!groups[key])groups[key]={third:third,service:service,product:product,count:0};groups[key].count++;partners[third]=(partners[third]||0)+1;services[service]=(services[service]||0)+1;});
      var rows=Object.keys(groups).map(function(k){return groups[k];}).sort(function(a,b){return b.count-a.count||a.third.localeCompare(b.third,'pt-BR');});
      tbody.innerHTML=rows.length?rows.map(function(r){return '<tr><td><span class="bi-partner-tag">'+escapeHtml(r.third)+'</span></td><td>'+escapeHtml(r.service)+'</td><td>'+escapeHtml(r.product)+'</td><td><strong>'+r.count+'</strong></td></tr>';}).join(''):'<tr><td colspan="4">Nenhuma demanda em aberto.</td></tr>';
      renderBiBars(chart,Object.keys(partners).map(function(k){return {label:k,count:partners[k]};}).sort(function(a,b){return b.count-a.count;}),'label','count','bi-fill-cyan');
      renderBiBars(serviceChart,Object.keys(services).map(function(k){return {label:k,count:services[k]};}).sort(function(a,b){return b.count-a.count;}),'label','count','bi-fill-orange');
    }

    function formatPartnerProductBreakdown(items) {
      var ped = 0, aba = 0, man = 0;
      items.forEach(function(t) {
        var p = normalizeProduct(t.product);
        if (p === 'PEDÁGIO') ped++;
        else if (p === 'ABASTECIMENTO') aba++;
        else if (p === 'MANUTENÇÃO') man++;
      });
      var parts = [];
      if (ped > 0) parts.push('Pedágio: ' + ped);
      if (aba > 0) parts.push('Abastecimento: ' + aba);
      if (man > 0) parts.push('Manutenção: ' + man);
      return parts.length ? parts.join(' • ') : 'Sem registros';
    }

    function renderSlaReport() {
      var completed=getBiFilteredTickets('Concluído');
      var totalCompleted = completed.length;
      var period=document.getElementById('biPeriodCaption');
      if(period) {
        var partsCap = [];
        if (biFilterFrom || biFilterTo) partsCap.push((biFilterFrom||'Início')+' — '+(biFilterTo||'Hoje'));
        else partsCap.push('Todo o histórico');
        if (biFilterThird) partsCap.push('Parceiro: ' + biFilterThird);
        if (biFilterPartnerType) partsCap.push(biFilterPartnerType + 's');
        period.textContent = partsCap.join(' · ');
      }

      var knownPartners=['MoveMais','T.I','Financeiro','ConnectCar','Cadastro','Control','Outros'];
      var dynamicPartners = Array.from(new Set(completed.map(function(t){ return getTicketThird(t) || 'Outros'; })));
      var allPartnerNames = knownPartners.slice();
      dynamicPartners.forEach(function(dp){ if (allPartnerNames.indexOf(dp) === -1) allPartnerNames.push(dp); });

      var partnerRows=allPartnerNames.filter(function(n){
        if (biFilterThird && n !== biFilterThird) return false;
        if (biFilterPartnerType && getPartnerType(n) !== biFilterPartnerType) return false;
        return true;
      }).map(function(n){
        var list=completed.filter(function(t){return (getTicketThird(t) || 'Outros')===n;});
        var share = totalCompleted > 0 ? Math.round((list.length / totalCompleted) * 100) : 0;
        return {
          name: n,
          type: getPartnerType(n),
          count: list.length,
          share: share,
          avg: biAverage(list),
          items: list,
          breakdown: formatPartnerProductBreakdown(list)
        };
      }).filter(function(r){return r.count>0;}).sort(function(a,b){return b.count-a.count || a.name.localeCompare(b.name,'pt-BR');});

      var extList=completed.filter(function(t){return getPartnerType(getTicketThird(t))==='Externo';});
      var intList=completed.filter(function(t){return getPartnerType(getTicketThird(t))==='Interno';});
      var extShare = totalCompleted > 0 ? Math.round((extList.length / totalCompleted) * 100) : 0;
      var intShare = totalCompleted > 0 ? Math.round((intList.length / totalCompleted) * 100) : 0;
      var extNames=Array.from(new Set(extList.map(function(t){return getTicketThird(t);}))).join(', ') || 'Ex.: MoveMais, ConnectCar';
      var intNames=Array.from(new Set(intList.map(function(t){return getTicketThird(t);}))).join(', ') || 'Ex.: T.I, Financeiro, Cadastro, Control';

      var productCards=document.getElementById('biProductCards');
      if(productCards){
        var extPartners = partnerRows.filter(function(r){ return r.type === 'Externo'; });
        var intPartners = partnerRows.filter(function(r){ return r.type === 'Interno'; });
        var extActiveClass = biFilterPartnerType === 'Externo' ? ' bi-card-selected' : '';
        var intActiveClass = biFilterPartnerType === 'Interno' ? ' bi-card-selected' : '';

        function renderSubPartnerCard(r) {
          var isExt = r.type === 'Externo';
          var isSelected = biFilterThird === r.name ? ' bi-card-selected' : '';
          return '<article class="bi-product-card bi-product-clickable bi-nested-card' + isSelected + '" data-partner="' + escapeHtml(r.name) + '" onclick="selectBiPartner(this.getAttribute(\'data-partner\'))" title="Clique para filtrar por ' + escapeHtml(r.name) + '">' +
            '<div class="bi-product-card-top"><span>' + escapeHtml(r.name) + '</span><span class="bi-type-badge ' + (isExt ? 'ext' : 'int') + '">' + r.share + '%</span></div>' +
            '<div class="bi-product-kpis"><div><strong>' + r.count + '</strong><small>Concluídos</small></div><div><strong>' + formatBiDays(r.avg) + '</strong><small>SLA médio</small></div></div>' +
            '<div class="bi-product-card-foot">' + escapeHtml(r.breakdown) + '</div>' +
          '</article>';
        }

        var extCardsHtml = extPartners.length
          ? '<div class="bi-group-subgrid">' + extPartners.map(renderSubPartnerCard).join('') + '</div>'
          : '<div class="bi-empty">Sem demandas de parceiros externos no período.</div>';

        var intCardsHtml = intPartners.length
          ? '<div class="bi-group-subgrid">' + intPartners.map(renderSubPartnerCard).join('') + '</div>'
          : '<div class="bi-empty">Sem demandas de setores internos no período.</div>';

        productCards.innerHTML =
          '<div class="bi-groups-split">' +
            '<div class="bi-group-box bi-group-external">' +
              '<div class="bi-group-box-head' + extActiveClass + '" data-partner-type="Externo" onclick="selectBiPartnerType(this.getAttribute(\'data-partner-type\'))" title="Clique para filtrar somente parceiros externos">' +
                '<div class="bi-group-title-wrap"><span class="bi-group-kicker">PARCEIROS EXTERNOS</span><strong>' + extList.length + ' concluídos · SLA médio ' + formatBiDays(biAverage(extList)) + '</strong></div>' +
                '<span class="bi-type-badge ext">' + extShare + '% do total</span>' +
              '</div>' +
              extCardsHtml +
            '</div>' +
            '<div class="bi-group-box bi-group-internal">' +
              '<div class="bi-group-box-head' + intActiveClass + '" data-partner-type="Interno" onclick="selectBiPartnerType(this.getAttribute(\'data-partner-type\'))" title="Clique para filtrar somente setores internos">' +
                '<div class="bi-group-title-wrap"><span class="bi-group-kicker">SETORES INTERNOS (T.I, Financeiro, Cadastro, Control)</span><strong>' + intList.length + ' concluídos · SLA médio ' + formatBiDays(biAverage(intList)) + '</strong></div>' +
                '<span class="bi-type-badge int">' + intShare + '% do total</span>' +
              '</div>' +
              intCardsHtml +
            '</div>' +
          '</div>';
      }

      var partnerChartEl = document.getElementById('biPartnerVolumeChart');
      if (partnerChartEl) {
        renderBiBars(partnerChartEl, partnerRows.map(function(r){ return { label: r.name + ' (' + r.type + ')', count: r.count }; }), 'label', 'count', 'bi-fill-cyan');
      }

      var partnerBody=document.getElementById('biPartnerBody');
      if(partnerBody){
        partnerBody.innerHTML=partnerRows.length?partnerRows.map(function(r){
          var isExt = r.type === 'Externo';
          return '<tr style="cursor:pointer;" data-partner="' + escapeHtml(r.name) + '" onclick="selectBiPartner(this.getAttribute(\'data-partner\'))">' +
            '<td><span class="bi-partner-tag">'+escapeHtml(r.name)+'</span></td>' +
            '<td><span class="bi-type-badge '+(isExt?'ext':'int')+'">'+r.type+'</span></td>' +
            '<td><strong>'+r.count+'</strong> <span style="color:var(--text-muted); font-size:10px;">('+r.share+'%)</span></td>' +
            '<td class="td-sla-medio">'+formatBiDays(r.avg)+'</td>' +
            '<td><span class="sla-product-muted">'+escapeHtml(r.breakdown)+'</span></td>' +
          '</tr>';
        }).join(''):'<tr><td colspan="5">Sem demandas concluídas para os filtros selecionados.</td></tr>';
      }

      var groups={};completed.forEach(function(t){
        var service=getDisplaySolicitation(t)||'Outros';
        var product=normalizeProduct(t.product)||'Não informado';
        var third=getTicketThird(t)||'Outros';
        var key=third+'|'+service;
        if(!groups[key]) groups[key]={service:service,third:third,products:{},items:[]};
        groups[key].products[product]=true;
        groups[key].items.push(t);
      });
      var micro=Object.keys(groups).map(function(k){
        var r=groups[k];
        var prodList=Object.keys(r.products).sort();
        var prodLabel=prodList.join(' • ');
        var official=null;
        prodList.forEach(function(p){ var o=biOfficialDays(p,r.service); if(o) official=o; });
        return {service:r.service,product:prodLabel,third:r.third,count:r.items.length,avg:biAverage(r.items),official:official};
      }).sort(function(a,b){return b.count-a.count||a.third.localeCompare(b.third,'pt-BR')||a.service.localeCompare(b.service,'pt-BR');});
      var microBody=document.getElementById('biSolicitationBody');if(microBody)microBody.innerHTML=micro.length?micro.map(function(r){return '<tr><td><span class="bi-partner-tag">'+escapeHtml(r.third)+'</span></td><td><strong>'+escapeHtml(r.service)+'</strong></td><td><span class="sla-product-muted">'+escapeHtml(r.product)+'</span></td><td><strong>'+r.count+'</strong></td><td class="td-sla-medio">'+formatBiDays(r.avg)+'</td><td class="td-sla-oficial">'+(r.official?r.official+' dias '+(r.service.indexOf('fora da TAG') !== -1 ? 'úteis' : 'corridos'):'<span class="bi-no-sla">Não definido</span>')+'</td></tr>';}).join(''):'<tr><td colspan="6">Sem solicitações concluídas para os filtros selecionados.</td></tr>';
      var microCount=document.getElementById('biSolicitationCount');if(microCount)microCount.textContent=micro.length+' combinações de parceiro e solicitação';
    }

// Atalho global (ESC fechar modais)
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        var modal = document.getElementById('modalOverlay');
        var drawer = document.getElementById('drawerOverlay');
        if (modal && modal.style.display === 'flex') {
          closeModalDirect(null);
          return;
        }
        if (drawer && drawer.style.display === 'flex') {
          closeDrawerDirect();
        }
      }
    });

    
    // =========================================================================
    // V44: AUTOMAÇÃO DE E-MAILS, ABAS DO DRAWER, MACROS DE RETORNO & AUDITORIA
    // =========================================================================
    function extractPlateFromTextV44(txt) {
      var m = String(txt || '').match(/\b([A-Z]{3}[-\s]?[0-9][A-Z0-9][0-9]{2})\b/i);
      return m ? m[1].toUpperCase().replace(/[\s-]/g, '') : '[PLACA]';
    }

    function switchDrawerTabV44(tabName) {
      var map = {
        resumo: { btn: 'btnDrawerTabResumo', pane: 'drawerTabPaneResumo' },
        comms:  { btn: 'btnDrawerTabComms',  pane: 'drawerTabPaneComms' },
        history:{ btn: 'btnDrawerTabHistory',pane: 'drawerTabPaneHistory' }
      };
      Object.keys(map).forEach(function(k) {
        var b = document.getElementById(map[k].btn);
        var p = document.getElementById(map[k].pane);
        if (b) b.classList.toggle('active', k === tabName);
        if (p) p.classList.toggle('active', k === tabName);
      });
    }

    function copyDrawerProtocol() {
      if (!activeSelectedTicket || !activeSelectedTicket.ipProtocol) return;
      navigator.clipboard.writeText(String(activeSelectedTicket.ipProtocol)).then(function() {
        showToast('Protocolo IP copiado: ' + activeSelectedTicket.ipProtocol);
      });
    }

    function copyDrawerEmail() {
      if (!activeSelectedTicket || !activeSelectedTicket.clientEmail) {
        showToast('Nenhum e-mail cadastrado neste card.', true);
        return;
      }
      navigator.clipboard.writeText(String(activeSelectedTicket.clientEmail)).then(function() {
        showToast('E-mail copiado: ' + activeSelectedTicket.clientEmail);
      });
    }

    function quickAddNoteFromResumo() {
      if (!activeSelectedTicket) return;
      var editForm = document.getElementById('drawerEditForm');
      if (editForm && editForm.style.display !== 'flex') {
        toggleEditDrawerForm();
      }
      appendTimestampedNote();
    }

    function onModalClientEmailInputV44() {
      var el = document.getElementById('modalClientEmailInput');
      var val = el ? (el.value || '').trim() : '';
      var chk = document.getElementById('modalNotifyClientCheck');
      if (chk) chk.checked = !!val;
    }

    function getV43AgingInfo(ticket) {
      var officialDays = getFixedPartnerSla(ticket.product, ticket.solicitacao);
      var mean = officialDays || 10;
      if (!officialDays) {
        var s = getDisplaySolicitation(ticket) || '';
        if (s === 'Contestação' || s === 'Cobrança fora da TAG') mean = 15.6;
        else if (s === 'Isenção') mean = 41.9;
        else if (s === 'Layout XML') mean = 7.6;
        else if (s === 'Erro de integração') mean = normalizeProduct(ticket.product) === 'PEDÁGIO' ? 22.7 : 3.5;
      }
      var start = parseDateBR(ticket.startDate);
      var elapsedDays = start ? (ticket.solicitacao === 'Cobrança fora da TAG' ? countBusinessDays(start, new Date()) : Math.max(0, (Date.now() - start.getTime()) / 86400000)) : 0;
      var ratio = mean > 0 ? (elapsedDays / mean) : 0;
      var pct = Math.round(ratio * 100);
      var color = '#10B981';
      if (ratio >= 0.95) color = '#EF4444';
      else if (ratio >= 0.65) color = '#F59E0B';
      return { mean: mean, elapsedDays: elapsedDays, ratio: ratio, pct: pct, barWidth: Math.min(100, Math.max(6, pct)), color: color };
    }

    function buildWhatsappClosingScriptV44(ticket) {
      var proto = ticket.ipProtocol || '[PROTOCOLO_IP]';
      var email = ticket.clientEmail || 'seu e-mail cadastrado';
      var sol = getDisplaySolicitation(ticket);
      return 'Perfeito! Já registrei sua solicitação de "' + sol + '" sob o Protocolo nº ' + proto + '.\n\n' +
        'Encaminhamos o caso ao setor responsável e todas as atualizações seguirão para ' + email + '.\n\n' +
        'Vou encerrar este atendimento por aqui para liberar sua avaliação. Caso tenha qualquer dúvida futura, basta nos acionar novamente informando o protocolo ' + proto + '!';
    }

    function openScriptModalForTicket(ticket) {
      var msg = buildWhatsappClosingScriptV44(ticket);
      var ta = document.getElementById('scriptModalText');
      if (ta) ta.value = msg;
      var ov = document.getElementById('scriptModalOverlay');
      if (ov) ov.style.display = 'flex';
    }

    function closeScriptModal(e) { if (e && e.target && e.target.id === 'scriptModalOverlay') closeScriptModalDirect(); }
    function closeScriptModalDirect() { var ov = document.getElementById('scriptModalOverlay'); if (ov) ov.style.display = 'none'; }
    function copyOpeningScriptFromModal() {
      var ta = document.getElementById('scriptModalText');
      if (!ta) return;
      navigator.clipboard.writeText(ta.value).then(function() { showToast('Mensagem de encerramento IP copiada!'); });
    }

    // =========================================================================
    // MACROS DE RETORNO DO PARCEIRO (ATUALIZAÇÃO INTERMEDIÁRIA AO CLIENTE)
    // =========================================================================
    function buildPartnerReturnMacroText(ticket, mode) {
      if (!ticket) return '';
      var sol = getDisplaySolicitation(ticket);
      var third = getTicketThird(ticket);
      var plate = extractPlateFromTextV44(ticket.description);
      var retDate = (ticket.returnDate && ticket.returnDate !== 'A definir') ? ticket.returnDate : '[DATA]';

      if (mode === 'livre') return '';
      if (mode === 'pendencia_doc') {
        return 'Recebemos um posicionamento sobre sua solicitação de ' + sol + ' (placa ' + plate + '). Para darmos sequência junto ao setor responsável, precisamos que nos envie/confirme os dados complementares respondendo a este e-mail.';
      }
      if (mode === 'isencao_prog') {
        return 'Confirmamos que sua solicitação de Isenção já está validada e agendada junto ao nosso Financeiro para aplicação no fechamento previsto em ' + retDate + '. Assim que o título for emitido com a isenção, enviaremos a confirmação final.';
      }
      if (mode === 'rastreio') {
        return 'Recebemos a atualização logística referente ao seu pedido (' + sol + '). O envio segue em andamento sob o código/previsão: [INSERIR CÓDIGO OU PREVISÃO].';
      }
      if (mode === 'em_analise' || mode === 'auto') {
        if (sol === 'Contestação') {
          return 'Recebemos atualização da operadora (' + third + ') referente à contestação da placa ' + plate + ': o caso segue em análise técnica dentro do prazo regulatório e retornaremos assim que o laudo final for liberado.';
        }
        if (sol === 'Cobrança fora da TAG') {
          return 'A operadora (' + third + ') informou que as passagens da placa ' + plate + ' estão em processamento para vínculo na TAG. Avisaremos por aqui assim que a regularização for concluída.';
        }
        if (sol === 'Isenção') {
          return 'Sua solicitação de Isenção está programada junto ao setor Financeiro para aplicação na emissão da fatura (' + retDate + '). Retornaremos com a confirmação assim que processada.';
        }
        return 'Recebemos um retorno parcial da equipe de ' + third + ' sobre sua solicitação de "' + sol + '" e seguimos acompanhando a conclusão. Qualquer dúvida, basta responder a este e-mail.';
      }
      return '';
    }

    function openPartnerReturnModal() {
      if (!activeSelectedTicket) return;
      var emailEl = document.getElementById('partnerReturnClientEmail');
      var selEl = document.getElementById('partnerReturnMacroSelect');
      var noteChk = document.getElementById('partnerReturnSaveNoteCheck');
      if (emailEl) emailEl.value = activeSelectedTicket.clientEmail || '';
      if (selEl) selEl.value = 'auto';
      if (noteChk) noteChk.checked = true;
      applyPartnerReturnMacro();
      var ov = document.getElementById('partnerReturnModalOverlay');
      if (ov) ov.style.display = 'flex';
    }

    function applyPartnerReturnMacro() {
      if (!activeSelectedTicket) return;
      var sel = document.getElementById('partnerReturnMacroSelect');
      var mode = sel ? (sel.value || 'auto') : 'auto';
      var ta = document.getElementById('partnerReturnMsgInput');
      if (ta) ta.value = buildPartnerReturnMacroText(activeSelectedTicket, mode);
    }

    function closePartnerReturnModal(e) { if (e && e.target && e.target.id === 'partnerReturnModalOverlay') closePartnerReturnModalDirect(); }
    function closePartnerReturnModalDirect() { var ov = document.getElementById('partnerReturnModalOverlay'); if (ov) ov.style.display = 'none'; }

    function confirmPartnerReturnEmail(e) {
      e.preventDefault();
      if (!activeSelectedTicket) return;
      var email = (document.getElementById('partnerReturnClientEmail').value || '').trim();
      var msg = (document.getElementById('partnerReturnMsgInput').value || '').trim();
      var saveNote = !!document.getElementById('partnerReturnSaveNoteCheck').checked;
      if (!email || !msg) {
        showToast('Preencha o e-mail do cliente e a mensagem de retorno.', true);
        return;
      }

      var now = new Date();
      var stamp = '[' + String(now.getDate()).padStart(2, '0') + '/' + String(now.getMonth() + 1).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ' - ' + getActiveOperator() + ' • Retorno enviado ao cliente]: ' + msg;

      var newDesc = activeSelectedTicket.description || '';
      if (saveNote) {
        newDesc = newDesc ? (stamp + '\n\n' + newDesc) : stamp;
      }

      var updatedTicket = Object.assign({}, activeSelectedTicket, {
        clientEmail: email,
        operator: activeSelectedTicket.operator || getActiveOperator(),
        description: newDesc,
        emailSentAt: now.toISOString(),
        emailSentBy: getActiveOperator(),
        updatedAt: now.toISOString()
      });

      allTickets = allTickets.map(function(t) { return t.id === updatedTicket.id ? updatedTicket : t; });
      saveStoredTickets();
      registerPendingOp('update', updatedTicket);
      setSyncBadge('syncing', '⏳ Enviando retorno ao cliente...');

      fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          apiKey: API_KEY,
          action: 'update',
          id: updatedTicket.id,
          ticket: updatedTicket,
          sendPartnerReturn: true,
          partnerReturnMsg: msg
        })
      })
      .then(function(res) { return res.json(); })
      .then(function(resp) {
        confirmPendingOp(updatedTicket.id);
        setSyncBadge('', '↻ ● Sincronizado');
        if (resp && resp.partnerReturnSent) {
          showToast('Retorno enviado por e-mail para ' + email + '!');
        } else {
          showToast('Card salvo, mas o e-mail não pôde ser disparado (verifique o endereço).', true);
        }
      })
      .catch(function() {
        setSyncBadge('offline', '↻ ● Pendente');
        showToast('Sem conexão no momento; alteração salva localmente.', true);
      });

      closePartnerReturnModalDirect();
      openDrawer(updatedTicket, true);
      renderAll();
    }

    // =========================================================================
    // MACROS DE CONCLUSÃO & FINALIZAÇÃO COM CONFIRMAÇÃO REAL DE E-MAIL
    // =========================================================================
    function buildCompleteMacroTextV44(ticket, mode) {
      if (!ticket) return '';
      var sol = getDisplaySolicitation(ticket);
      var plate = extractPlateFromTextV44(ticket.description);

      if (mode === 'livre') return '';
      if (mode === 'procedente') {
        return 'Informamos que a contestação referente à placa ' + plate + ' foi acatada pela operadora. O crédito/estorno correspondente já foi confirmado para lançamento na sua fatura.';
      }
      if (mode === 'improcedente') {
        return 'Após análise técnica junto à concessionária/operadora referente à placa ' + plate + ', a cobrança foi confirmada como devida conforme registro de passagem. Permanecemos à disposição em caso de dúvidas.';
      }
      if (mode === 'fora_tag') {
        return 'Confirmamos que as passagens da placa ' + plate + ' foram devidamente vinculadas à TAG junto à operadora, concluindo a regularização.';
      }
      if (mode === 'isencao_ok') {
        return 'Confirmamos que a isenção solicitada foi aplicada pelo nosso setor Financeiro na sua fatura conforme programado.';
      }
      if (mode === 'ti_resolvido') {
        return 'Nossa equipe técnica concluiu o ajuste referente a "' + sol + '". Pedimos que valide o acesso/operação e, caso precise de algo adicional, basta responder a este e-mail.';
      }
      if (sol === 'Contestação') return 'Informamos que a análise da sua contestação (placa ' + plate + ') foi concluída junto à operadora. Confira os detalhes: [AJUSTAR PARECER].';
      if (sol === 'Cobrança fora da TAG') return 'Confirmamos que a inclusão das passagens fora da TAG (placa ' + plate + ') foi concluída junto à MoveMais.';
      if (sol === 'Isenção') return 'Confirmamos que a isenção solicitada foi processada e aplicada pelo nosso setor Financeiro.';
      if (['Layout XML', 'Erro de integração', 'Correção/Liberação de tela', 'E-mail/IP em supressão'].indexOf(sol) !== -1) {
        return 'Informamos que a tratativa técnica referente a "' + sol + '" foi concluída pela nossa equipe de T.I.';
      }
      return 'Sua solicitação referente a "' + sol + '" foi concluída pela nossa equipe. Permanecemos à disposição!';
    }

    function applyCompleteMacroV44() {
      if (!activeSelectedTicket) return;
      var sel = document.getElementById('completeMacroSelect');
      var mode = sel ? (sel.value || 'auto') : 'auto';
      var ta = document.getElementById('completeResolutionMsg');
      if (ta) ta.value = buildCompleteMacroTextV44(activeSelectedTicket, mode);
    }

    function openCompleteModal() {
      if (!activeSelectedTicket) return;
      var emailEl = document.getElementById('completeClientEmail');
      var selEl = document.getElementById('completeMacroSelect');
      var chkEl = document.getElementById('completeSendEmailCheck');
      if (emailEl) emailEl.value = activeSelectedTicket.clientEmail || '';
      if (selEl) selEl.value = 'auto';
      if (chkEl) chkEl.checked = !!activeSelectedTicket.clientEmail;
      applyCompleteMacroV44();
      var ov = document.getElementById('completeModalOverlay');
      if (ov) ov.style.display = 'flex';
    }
    function closeCompleteModal(e) { if (e && e.target && e.target.id === 'completeModalOverlay') closeCompleteModalDirect(); }
    function closeCompleteModalDirect() { var ov = document.getElementById('completeModalOverlay'); if (ov) ov.style.display = 'none'; }

    function confirmCompleteTicket(e) {
      e.preventDefault();
      if (!activeSelectedTicket) return;
      var email = (document.getElementById('completeClientEmail').value || '').trim();
      var resMsg = (document.getElementById('completeResolutionMsg').value || '').trim();
      var sendMail = !!document.getElementById('completeSendEmailCheck').checked;
      if (sendMail && !email) { showToast('Informe o e-mail do cliente ou desmarque o envio.', true); return; }

      var now = new Date();
      var d = String(now.getDate()).padStart(2, '0');
      var m = String(now.getMonth() + 1).padStart(2, '0');
      var y = now.getFullYear();
      var h = String(now.getHours()).padStart(2, '0');
      var min = String(now.getMinutes()).padStart(2, '0');
      var nowStr = d + '/' + m + '/' + y + ' ' + h + ':' + min;

      var start = parseDateBR(activeSelectedTicket.startDate);
      var diffDays = start ? Math.max(0.1, (now - start) / (1000 * 60 * 60 * 24)).toFixed(1) : '1.0';

      var updatedTicket = Object.assign({}, activeSelectedTicket, {
        status: 'Concluído',
        endDate: nowStr,
        durationDays: parseFloat(diffDays),
        returnDate: d + '/' + m + '/' + y,
        clientEmail: email,
        resolutionMessage: resMsg,
        emailSentAt: sendMail ? now.toISOString() : (activeSelectedTicket.emailSentAt || ''),
        emailSentBy: sendMail ? getActiveOperator() : (activeSelectedTicket.emailSentBy || ''),
        updatedAt: now.toISOString()
      });

      allTickets = allTickets.map(function(t) { return t.id === updatedTicket.id ? updatedTicket : t; });
      saveStoredTickets();

      if (sendMail) {
        registerPendingOp('update', updatedTicket);
        setSyncBadge('syncing', '⏳ Finalizando e enviando e-mail...');
        fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ apiKey: API_KEY, action: 'update', id: updatedTicket.id, ticket: updatedTicket, sendClientEmail: true })
        })
        .then(function(res) { return res.json(); })
        .then(function(resp) {
          confirmPendingOp(updatedTicket.id);
          setSyncBadge('', '↻ ● Sincronizado');
          if (resp && resp.emailSent) {
            showToast('Demanda finalizada e e-mail enviado para ' + email + '!');
          } else {
            showToast('Demanda finalizada, mas o e-mail não foi disparado (verifique se já estava concluída).', true);
          }
        })
        .catch(function() {
          setSyncBadge('offline', '↻ ● Pendente');
        });
      } else {
        sendMutationToSheet('update', updatedTicket, false);
        showToast('Demanda finalizada (SLA: ' + diffDays + ' dias)!');
      }

      closeCompleteModalDirect();
      openDrawer(updatedTicket);
      renderAll();
    }

    var _origMapSheetRowV42 = mapSheetRowToTicket;
    mapSheetRowToTicket = function(row) {
      var obj = _origMapSheetRowV42(row);
      obj.ipProtocol = String(row.ipProtocol || row['Protocolo IP'] || '').trim();
      obj.clientEmail = String(row.clientEmail || row['E-mail do Cliente'] || '').trim();
      obj.resolutionMessage = String(row.resolutionMessage || row['Parecer Final'] || '').trim();
      obj.emailSentAt = String(row.emailSentAt || '').trim();
      obj.emailSentBy = String(row.emailSentBy || '').trim();
      obj.partnerNotifiedAt = String(row.partnerNotifiedAt || '').trim();
      obj.exemptionAlertSentAt = String(row.exemptionAlertSentAt || '').trim();
      return obj;
    };

    var _origIsTicketSynced = isTicketSyncedWithSheet;
    isTicketSyncedWithSheet = function(sheetTicket, localTicket) {
      if (!_origIsTicketSynced(sheetTicket, localTicket)) return false;
      return normTextVal(sheetTicket.ipProtocol) === normTextVal(localTicket.ipProtocol) &&
             normTextVal(sheetTicket.clientEmail) === normTextVal(localTicket.clientEmail);
    };

    var _origOpenDrawerV42 = openDrawer;
    openDrawer = function(ticket, keepViewMode) {
      if (!keepViewMode) switchDrawerTabV44('resumo');
      _origOpenDrawerV42(ticket, keepViewMode);
      var t = activeSelectedTicket || ticket;
      if (!t) return;

      var protoBadge = document.getElementById('drawerProtoBadge');
      if (protoBadge) {
        if (t.ipProtocol) { protoBadge.style.display = 'inline-flex'; protoBadge.textContent = 'IP: ' + t.ipProtocol + ' ❐'; }
        else protoBadge.style.display = 'none';
      }

      var headerPartner = document.getElementById('drawerHeaderPartnerBadge');
      if (headerPartner) headerPartner.textContent = getTicketThird(t) || '-';
      var headerAgent = document.getElementById('drawerHeaderAgentBadge');
      if (headerAgent) headerAgent.textContent = t.operator || '-';

      var topSlaStrip = document.getElementById('drawerTopSlaStrip');
      if (topSlaStrip) {
        if (t.status === 'Concluído') {
          topSlaStrip.style.display = 'none';
        } else {
          topSlaStrip.style.display = 'flex';
          var aging = getV43AgingInfo(t);
          var fill = document.getElementById('drawerTopAgingFill');
          if (fill) {
            fill.style.width = aging.barWidth + '%';
            fill.style.background = aging.color;
          }
        }
      }

      var btnPR = document.getElementById('btnPartnerReturnTicket');
      if (btnPR) btnPR.style.display = (t.status === 'Em andamento') ? 'inline-flex' : 'none';

      var emailVal = document.getElementById('drawerEmailVal');
      if (emailVal) emailVal.textContent = t.clientEmail || 'Não informado';
      var editProto = document.getElementById('editDrawerIpProtocol');
      if (editProto) editProto.value = t.ipProtocol || '';
      var editEmail = document.getElementById('editDrawerClientEmail');
      if (editEmail) editEmail.value = t.clientEmail || '';

      var linkEl = document.getElementById('drawerBitrixLink');
      var plainEl = document.getElementById('drawerEmailSubjectPlain');
      if (linkEl && plainEl && t.bitrixLink) {
        var isUrl = /^https?:\/\//i.test(String(t.bitrixLink).trim());
        linkEl.style.display = isUrl ? 'inline' : 'none';
        plainEl.style.display = isUrl ? 'none' : 'inline';
        if (!isUrl) plainEl.textContent = t.bitrixLink;
      }

      var resCell = document.getElementById('drawerResolutionCellV44');
      var resVal = document.getElementById('drawerResolutionValV44');
      if (resCell && resVal) {
        if (t.resolutionMessage) {
          resCell.style.display = 'block';
          resVal.textContent = t.resolutionMessage;
        } else {
          resCell.style.display = 'none';
        }
      }

      var msgBox = document.getElementById('drawerCustomerMessageBox');
      var msgTxt = document.getElementById('drawerCustomerMessageText');
      if (msgBox && msgTxt) {
        msgBox.style.display = 'block';
        msgTxt.innerText = buildWhatsappClosingScriptV44(t);
      }
      var audP = document.getElementById('drawerAuditPartnerSent');
      if (audP) audP.textContent = t.partnerNotifiedAt ? formatDateDisplay(t.partnerNotifiedAt) : 'Não disparado automaticamente';
      var audC = document.getElementById('drawerAuditClientSent');
      if (audC) audC.textContent = t.emailSentAt ? formatDateDisplay(t.emailSentAt) : (t.clientEmail ? 'Na abertura / Aguardando retorno' : 'Cliente sem e-mail');
      var audB = document.getElementById('drawerAuditSentBy');
      if (audB) audB.textContent = t.emailSentBy || t.operator || '-';
    };

    var _origToggleEditV42 = toggleEditDrawerForm;
    toggleEditDrawerForm = function() {
      _origToggleEditV42();
      var editForm = document.getElementById('drawerEditForm');
      var isEditing = editForm && editForm.style.display === 'flex';
      var tabsNav = document.querySelector('.drawer-tabs-nav-v44');
      if (tabsNav) tabsNav.style.display = isEditing ? 'none' : 'grid';
      ['drawerTabPaneResumo', 'drawerTabPaneComms', 'drawerTabPaneHistory'].forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        if (isEditing) el.classList.remove('active');
      });
      if (!isEditing) {
        switchDrawerTabV44('resumo');
        if (activeSelectedTicket && activeSelectedTicket.solicitacao === 'Isenção') {
          var dg = document.getElementById('drawerDetailGrid');
          if (dg) dg.style.display = 'none';
        }
      }
    };

    var _origHandleSaveDrawerEditV42 = handleSaveDrawerEdit;
    handleSaveDrawerEdit = function(e) {
      var prevId = activeSelectedTicket ? activeSelectedTicket.id : null;
      var ipProto = document.getElementById('editDrawerIpProtocol') ? document.getElementById('editDrawerIpProtocol').value.trim() : '';
      var cEmail = document.getElementById('editDrawerClientEmail') ? document.getElementById('editDrawerClientEmail').value.trim() : '';

      var _origSend = sendMutationToSheet;
      sendMutationToSheet = function() { return Promise.resolve(); };
      try {
        _origHandleSaveDrawerEditV42(e);
      } finally {
        sendMutationToSheet = _origSend;
      }

      if (prevId) {
        allTickets = allTickets.map(function(t) {
          if (t.id === prevId) {
            return Object.assign({}, t, { ipProtocol: ipProto, clientEmail: cEmail });
          }
          return t;
        });
        saveStoredTickets();
        var updated = allTickets.find(function(t) { return t.id === prevId; });
        if (updated) {
          sendMutationToSheet('update', updated, false);
          openDrawer(updated, false);
        }
      }
    };

    // [V57] Camadas legadas de modal V42/V44 consolidadas no controlador V57.

    var _origRenderAllV42 = renderAll;
    renderAll = function() {
      var qInput = document.getElementById('searchInput');
      var qVal = qInput ? (qInput.value || '').toLowerCase().trim() : '';
      if (qVal) {
        allTickets.forEach(function(t) {
          if (t.ipProtocol && String(t.description || '').indexOf(t.ipProtocol) === -1) {
            t._tmpDescOrig = t.description;
            t.description = (t.description || '') + ' [IP:' + t.ipProtocol + ']';
          }
        });
      }
      try {
        _origRenderAllV42();
      } finally {
        if (qVal) {
          allTickets.forEach(function(t) {
            if (t._tmpDescOrig !== undefined) {
              t.description = t._tmpDescOrig;
              delete t._tmpDescOrig;
            }
          });
        }
      }
    };

    var _origRenderPartnerCardsV42 = renderPartnerCardsColumn;
    renderPartnerCardsColumn = function(containerId, list, showSubPartnerTag) {
      _origRenderPartnerCardsV42(containerId, list, showSubPartnerTag);
      var container = document.getElementById(containerId);
      if (!container || !list || !list.length) return;
      var sorted = list.slice().sort(function(a, b) {
        var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
        var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
        return openSortMode === 'newest' ? tb - ta : ta - tb;
      });
      var cards = container.querySelectorAll('.progress-card');
      cards.forEach(function(card, idx) {
        var t = sorted[idx];
        if (!t) return;
        var aging = getV43AgingInfo(t);
        if (t.ipProtocol) {
          var badgeRow = document.createElement('div');
          badgeRow.className = 'card-badges-row-v43';
          badgeRow.innerHTML = '<span class="tag-pill-v43 tag-proto-v43">IP: ' + escapeHtml(t.ipProtocol) + '</span>';
          var head = card.querySelector('.card-readable-head');
          if (head && head.nextSibling) card.insertBefore(badgeRow, head.nextSibling);
        }
        var bar = document.createElement('div');
        bar.className = 'aging-bar-track-v43';
        bar.title = 'Régua semafórica de SLA: ' + aging.pct + '% consumido';
        bar.innerHTML = '<div class="aging-bar-fill-v43" style="width:' + aging.barWidth + '%; background:' + aging.color + ';"></div>';
        card.appendChild(bar);
      });
    };

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        if (document.getElementById('partnerReturnModalOverlay') && document.getElementById('partnerReturnModalOverlay').style.display === 'flex') { closePartnerReturnModalDirect(); return; }
        if (document.getElementById('scriptModalOverlay') && document.getElementById('scriptModalOverlay').style.display === 'flex') { closeScriptModalDirect(); return; }
        if (document.getElementById('completeModalOverlay') && document.getElementById('completeModalOverlay').style.display === 'flex') { closeCompleteModalDirect(); return; }
      }
    });

    try {
      if (!localStorage.getItem(OPERATOR_KEY) && localStorage.getItem('truckpag_active_operator_v27')) {
        localStorage.setItem(OPERATOR_KEY, localStorage.getItem('truckpag_active_operator_v27'));
      }
      if (!localStorage.getItem(TEAM_LIST_KEY) && localStorage.getItem('truckpag_team_list_v27')) {
        localStorage.setItem(TEAM_LIST_KEY, localStorage.getItem('truckpag_team_list_v27'));
      }
    } catch(e) {}

    refreshOperatorDropdowns();
    renderAll();
    window.setInterval(renderAll, 60000);
    syncFromGoogleSheets(false);

  
    // =========================================================================
    // V46: PATCH COMPLETO SOBRE O INDEX V44 ORIGINAL (COM FALLBACK & E-MAILS)
    // =========================================================================
    (function() {
      if (!window.pdfjsLib) {
        var s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        document.head.appendChild(s);
      }
      if (!window.XLSX) {
        var sx = document.createElement('script');
        sx.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
        document.head.appendChild(sx);
      }

      ['modalProductSelect', 'editDrawerProduct', 'filterProductSelect', 'recordsProduct', 'biFilterProduct'].forEach(function(id) {
        var sel = document.getElementById(id);
        if (sel && !sel.querySelector('option[value="PLATAFORMA"]')) {
          var opt = document.createElement('option');
          opt.value = 'PLATAFORMA';
          opt.textContent = 'Plataforma (Geral)';
          sel.appendChild(opt);
        }
      });

      var _origNormProd = normalizeProduct;
      normalizeProduct = function(p) {
        var raw = String(p || '').trim().toUpperCase();
        if (raw.indexOf('PLAT') !== -1 || raw.indexOf('GERAL') !== -1) return 'PLATAFORMA';
        return _origNormProd(p);
      };

      var form = document.getElementById('newDemandForm');
      if (form && !document.getElementById('v45HelperContainer')) {
        var helperDiv = document.createElement('div');
        helperDiv.id = 'v45HelperContainer';
        helperDiv.className = 'form-col-full';
        helperDiv.style.cssText = 'background:#1d2933;border:1px dashed var(--border-strong);border-radius:4px;padding:10px 12px;display:none;flex-direction:column;gap:8px;';
        helperDiv.innerHTML =
          '<div id="v45TagBox" style="display:none;">' +
            '<div style="font-weight:800;color:var(--tp-green);font-size:11px;margin-bottom:6px;">#01 Cobrança fora da TAG • Lote por Placa & Quarentena 7d</div>' +
            '<div class="edit-grid-2">' +
              '<div><label class="edit-label">Placas (1 card por placa no mesmo IP)</label><textarea class="edit-textarea" id="v45TagPlates" rows="2" placeholder="TTT6D47&#10;ABC1D23"></textarea></div>' +
              '<div><label class="edit-label">Data da passagem mais recente</label><input class="edit-input" type="date" id="v45TagDate" value="2026-12-11" onchange="v45EvalQuarantine()" /></div>' +
            '</div>' +
            '<div style="margin-top:6px;"><label class="edit-label">Extrator rápido (colar texto do Pedágio Digital)</label><textarea class="edit-textarea" id="v45TagRaw" rows="2" oninput="v45ExtractTag()"></textarea><div id="v45TagSummary" style="font-size:10.5px;color:var(--tp-green);font-weight:700;margin-top:3px;"></div></div>' +
          '</div>' +
          '<div id="v45ContestBox" style="display:none;">' +
            '<div style="font-weight:800;color:var(--tp-green);font-size:11px;margin-bottom:6px;">#02 Contestação • Subtipos & Leitor PDF MoveMais</div>' +
            '<div class="edit-grid-2">' +
              '<div><label class="edit-label">Subtipo</label><select class="edit-select" id="v45ContestSub" onchange="v45ToggleContestSub()"><option value="EIXO">Divergência de Eixos</option><option value="DUPLICIDADE">Cobrança em Duplicidade</option><option value="EVASAO">Evasão / Multa (TAG Ativa)</option></select></div>' +
              '<div id="v45ContestAxisWrap"><label class="edit-label">Eixo correto (lote)</label><div style="display:flex;gap:6px;"><input class="edit-input" type="number" id="v45ContestAxis" value="7" /><button type="button" class="btn-stamp" onclick="v45ApplyAxis()">Aplicar</button></div></div>' +
            '</div>' +
            '<div style="margin-top:6px;"><label class="edit-label">Importar PDF MoveMais (Transaction ID)</label><input class="edit-input" type="file" accept="application/pdf" onchange="v45ReadPdf(event)" /></div>' +
          '</div>' +
          '<div id="v45VpoBox" style="display:none;">' +
            '<div style="font-weight:800;color:var(--tp-green);font-size:11px;margin-bottom:6px;">#03 Exceção de VPO • Lote CNPJ ANTT</div>' +
            '<div class="edit-grid-2">' +
              '<div><label class="edit-label">CNPJ ANTT</label><input class="edit-input" id="v45VpoCnpj" placeholder="00.000.000/0001-00" /></div>' +
              '<div><label class="edit-label">Placas do lote</label><input class="edit-input" id="v45VpoPlates" placeholder="ABC1D23, DEF4G56" /></div>' +
            '</div>' +
          '</div>';

        var descEl = document.getElementById('modalDescInput');
        if (descEl && descEl.parentElement && descEl.parentElement.parentElement === form) {
          form.insertBefore(helperDiv, descEl.parentElement);
        } else {
          form.appendChild(helperDiv);
        }
      }

      window.v45EvalQuarantine = function() {
        var v = document.getElementById('v45TagDate')?.value;
        if (!v) return;
        var diff = Math.floor((new Date() - new Date(v + 'T12:00:00')) / 86400000);
        var fb = document.getElementById('modalFeedbackText');
        if (fb) fb.innerText = diff < 7 ? ('Quarentena ativa (' + diff + 'd/7d): aguarda 7º dia antes de acionar MoveMais.') : ('Prazo de 7 dias atingido: pronto para acionar MoveMais.');
      };
      window.v45ExtractTag = function() {
        var raw = document.getElementById('v45TagRaw')?.value || '';
        var vals = [...raw.matchAll(/R\$\s*([\d.,]+)/g)].map(function(m){ return parseFloat(m[1].replace(/\./g,'').replace(',','.')) || 0; });
        var sum = vals.reduce(function(a,b){ return a+b; }, 0);
        var el = document.getElementById('v45TagSummary');
        if (el) el.innerText = vals.length ? (vals.length + ' passagem(ns) • Total: R$ ' + sum.toFixed(2).replace('.',',')) : '';
      };
      window.v45ToggleContestSub = function() {
        var sub = document.getElementById('v45ContestSub')?.value;
        var w = document.getElementById('v45ContestAxisWrap');
        if (w) w.style.display = (sub === 'EIXO') ? 'block' : 'none';
      };
      window.v45ApplyAxis = function() {
        var ax = document.getElementById('v45ContestAxis')?.value || '7';
        var d = document.getElementById('modalDescInput');
        if (d) d.value = (d.value ? d.value + '\n' : '') + 'Eixo correto em lote: ' + ax + ' eixos.';
        showToast('Eixo ' + ax + ' aplicado!');
      };
      window.v45ReadPdf = async function(ev) {
        var file = ev.target.files?.[0];
        if (!file || !window.pdfjsLib) return;
        try {
          var buf = await file.arrayBuffer();
          var pdf = await pdfjsLib.getDocument({ data: buf }).promise;
          var txt = '';
          for (var i = 1; i <= pdf.numPages; i++) {
            var p = await pdf.getPage(i);
            var c = await p.getTextContent();
            txt += c.items.map(function(x){ return x.str; }).join(' ') + '\n';
          }
          var ids = [...new Set([...txt.matchAll(/\b\d{11}\b/g)].map(function(m){ return m[0]; }))];
          if (ids.length) {
            var d = document.getElementById('modalDescInput');
            if (d) d.value = 'Transaction IDs (MoveMais): ' + ids.join(', ') + (d.value ? '\n' + d.value : '');
            showToast(ids.length + ' Transaction ID(s) extraído(s) do PDF!');
          } else {
            showToast('PDF lido; nenhum Transaction ID de 11 dígitos encontrado.', true);
          }
        } catch (e) {
          showToast('Falha ao ler PDF local.', true);
        }
      };

      var _origOnServiceChange = onModalServiceChange;
      onModalServiceChange = function() {
        _origOnServiceChange();
        var prod = normalizeProduct(document.getElementById('modalProductSelect')?.value);
        var serv = document.getElementById('modalServiceSelect')?.value;
        var hc = document.getElementById('v45HelperContainer');
        var tb = document.getElementById('v45TagBox');
        var cb = document.getElementById('v45ContestBox');
        var vb = document.getElementById('v45VpoBox');
        if (tb) tb.style.display = (serv === 'Cobrança fora da TAG') ? 'block' : 'none';
        if (cb) cb.style.display = (serv === 'Contestação') ? 'block' : 'none';
        if (vb) vb.style.display = (serv === 'Exceção VPO') ? 'block' : 'none';
        if (hc) hc.style.display = (serv === 'Cobrança fora da TAG' || serv === 'Contestação' || serv === 'Exceção VPO') ? 'flex' : 'none';

        var pChk = document.getElementById('modalNotifyPartnerCheck');
        if (prod === 'PLATAFORMA' || serv === 'Correção/Liberação de tela') {
          if (document.getElementById('modalTerceiroSelect')) document.getElementById('modalTerceiroSelect').value = 'T.I';
          if (pChk) pChk.checked = false;
        } else if (serv === 'Isenção') {
          if (document.getElementById('modalTerceiroSelect')) document.getElementById('modalTerceiroSelect').value = 'Financeiro';
          if (pChk) pChk.checked = false;
        }
      };

      // Fallback de create quando update falha na planilha + flags de e-mail
      sendMutationToSheet = function(actionType, ticketData, isRetry) {
        var tid = String(ticketData.id || '').trim();
        if (!isRetry) registerPendingOp(actionType, ticketData);
        setSyncBadge('syncing', '⏳ Salvando & enviando...');

        var knownIds = getKnownSheetIds();
        var isInitialSeed = typeof INITIAL_ID_SET !== 'undefined' && !!INITIAL_ID_SET[tid];
        var cleanTicket = Object.assign({}, ticketData, {
          id: tid,
          returnDate: formatOnlyDateBR(ticketData.returnDate)
        });
        var isTI = String(cleanTicket.terceiro || '').toUpperCase() === 'T.I';
        var isExemption = cleanTicket.solicitacao === 'Isenção';

        function postAction(act) {
          var payload = {
            apiKey: API_KEY,
            action: act,
            id: tid,
            ticket: cleanTicket,
            sendOpeningEmails: act === 'create',
            notifyClient: !!(act === 'create' && cleanTicket.clientEmail && document.getElementById('modalNotifyClientCheck')?.checked),
            notifyPartner: !!(act === 'create' && !isTI && !isExemption && document.getElementById('modalNotifyPartnerCheck')?.checked)
          };
          return fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          }).then(function(res) { return res.text(); });
        }

        var isTomb = (cleanTicket.isDeleted === true || cleanTicket.isDeleted === 'true' || String(cleanTicket.status || '').toLowerCase() === 'excluído');
        var effectiveAction = isTomb ? 'delete' : actionType;
        if (effectiveAction === 'update' && !knownIds[tid] && (hasLoadedFromSheet || isInitialSeed)) {
          effectiveAction = 'create';
        }

        var req = postAction(effectiveAction).then(function(raw) {
          var parsed = null;
          try { parsed = JSON.parse(raw); } catch(e) {}
          if (parsed && parsed.status === 'error' && effectiveAction === 'update') {
            return postAction('create').then(function(retryRaw) {
              var retryParsed = null;
              try { retryParsed = JSON.parse(retryRaw); } catch(e) {}
              if (retryParsed && retryParsed.status === 'error') {
                throw new Error(retryParsed.message || 'Erro no Apps Script');
              }
              return retryParsed;
            });
          }
          if (parsed && parsed.status === 'error') {
            throw new Error(parsed.message || 'Erro no Apps Script');
          }
          return parsed;
        }).then(function(parsed) {
          var k = getKnownSheetIds();
          k[tid] = true;
          saveKnownSheetIds(k);
          confirmPendingOp(tid);
          setSyncBadge('', '↻ ● Sincronizado');
          if (parsed && (parsed.sentClient || parsed.sentPartner)) {
            showToast('E-mail disparado via Apps Script!');
          }
        }).catch(function(err) {
          console.warn('Falha no envio ao Apps Script:', err);
          setSyncBadge('offline', '↻ ● Pendente');
        });

        if (tid) {
          inFlightMutations[tid] = req.finally(function() { delete inFlightMutations[tid]; });
          return inFlightMutations[tid];
        }
        return req;
      };

      var _origSaveDemand = handleSaveDemandForm;
      handleSaveDemandForm = function(e) {
        var serv = document.getElementById('modalServiceSelect')?.value;
        var platesRaw = (document.getElementById('v45TagPlates')?.value || '').trim();
        var plates = (serv === 'Cobrança fora da TAG' && platesRaw)
          ? platesRaw.split(/[\n,;\s]+/).map(function(s){ return s.trim().toUpperCase(); }).filter(Boolean)
          : [];

        if (plates.length <= 1) {
          if (plates.length === 1) {
            var d = document.getElementById('modalDescInput');
            if (d && d.value.indexOf(plates[0]) === -1) d.value = '[Placa ' + plates[0] + '] ' + d.value;
          }
          return _origSaveDemand(e);
        }

        e.preventDefault();
        var f = e.target;
        var ipProto = document.getElementById('modalIpProtocolInput')?.value.trim() || '';
        var cEmail = document.getElementById('modalClientEmailInput')?.value.trim() || '';
        var vpoCnpj = document.getElementById('v45VpoCnpj')?.value.trim() || '';
        var now = new Date();
        var stamp = String(now.getDate()).padStart(2,'0')+'/'+String(now.getMonth()+1).padStart(2,'0')+'/'+now.getFullYear()+' '+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
        var baseDesc = f.desc.value.trim();
        if (serv === 'Exceção VPO' && vpoCnpj) baseDesc = 'CNPJ ANTT: ' + vpoCnpj + '\n' + baseDesc;

        var firstRec = null;
        plates.forEach(function(pl, idx) {
          var rec = {
            id: 'REC-' + String(Date.now()).slice(-6) + '-' + idx + '-' + Math.floor(100 + Math.random()*899),
            mes: getCurrentMonthKey(),
            operator: f.operator.value || getActiveOperator(),
            product: normalizeProduct(document.getElementById('modalProductSelect').value),
            client: f.client.value.trim(),
            contact: f.contact.value.trim(),
            clientEmail: cEmail,
            ipProtocol: ipProto,
            solicitacao: serv,
            terceiro: document.getElementById('modalTerceiroSelect').value || 'MoveMais',
            bitrixLink: (document.getElementById('modalLinkInput')?.value || '').trim(),
            status: 'Em andamento',
            startDate: stamp,
            endDate: '',
            durationDays: null,
            returnDate: formatOnlyDateBR(f.returnDate.value) || 'A definir',
            description: '[Placa ' + pl + '] ' + baseDesc,
            updatedAt: now.toISOString()
          };
          allTickets.unshift(rec);
          if (!firstRec) firstRec = rec;
          sendMutationToSheet('create', rec, false);
        });
        saveStoredTickets();
        document.getElementById('modalOverlay').style.display = 'none';
        renderAll();
        if (firstRec) openDrawer(firstRec);
        showToast(plates.length + ' cards criados no mesmo Protocolo IP!');
      };
    })();

    // =========================================================================
    // BASE ATIVA DE CLIENTES TRUCKPAG (2.918 CLIENTES DO CSV)
    // =========================================================================
    window.TP_ACTIVE_CLIENTS_DB = [["17398","A & J GENEROS ALIMENTICIOS"],["28111","A C TRANSPORTES"],["20123","A F C C"],["25143","A J R TRANSPORTES E LOGISTICA"],["24725","A L TRANSPORTES"],["24746","A L TRANSPORTES - FILIAL PE"],["24745","A L TRANSPORTES - FILIAL SC"],["24744","A L TRANSPORTES - FILIAL SP"],["2747","A MACIEL DE SOUZA CLINICA VETERINARIA"],["4352","A R EXPRESSO"],["27121","A&F LOGISTICA E TRANSPORTES"],["17887","A+ TRANSPORTES E LOGISTICA"],["25868","A. O. VENTURIN"],["4644","A.C. CUSTODIO"],["17403","A.FRAZON COMERCIO DE AUTO PECAS"],["13255","A.M.F COMPANY AMBIENTAL"],["8963","A.R. EXPRESS TRANSPORTE E LOGISTICA"],["3633","ABASTESUL"],["13315","ABR TRANSPORTES"],["3860","ACD LOGISTICA"],["1369","ACF ENGENHARIA"],["8959","ACG INDUSTRIA DE MOVEIS"],["27693","ACO PRONTO"],["27686","ACOFER"],["22359","ACTIVAS PLASTICOS INDUSTRIAIS"],["9107","AD SOUZA TRANSPORTES (DESATIVADO)"],["9110","AD SOUZA TRANSPORTES E LOGISTICA"],["5284","ADAIR TRANSPORTES"],["5587","ADAMES TRANSPORTES"],["28832","ADEMIR COMERCIO"],["1","ADMIN TRUCKPAG"],["25180","ADMIN TRUCKPAG - (PRE-PAGO) TESTE"],["28020","ADMIN TRUCKPAG - CHECKLIST"],["28432","AE COMERCIO DE BEBIDAS"],["27268","AEM TRANSPORTES"],["4654","AF. SOLUCOES AMBIENTAIS"],["8812","AG TRANSPORTES"],["3885","AGCERES LOGISTICA"],["27858","AGEU DE LIMA ROSA - A D UTILIDADES"],["1053","AGICARGO"],["3850","AGILIZA TRANSPORTES"],["22603","AGILLE LOGISTICA TRANSPORTES"],["28207","AGLOG LOGISTICA"],["27186","AGOSTINI E BOTTEGA"],["17688","AGR - AGRO RIO TRANSPORTES E COMERCIO"],["24045","AGREGA MAIS TRANSPORTE E LOGISTICA"],["22157","AGRICOLA TERRA FERTIL"],["25198","AGRICOPEL COMERCIO DE DERIVADOS DE PETROLEO"],["27216","AGRO CECCHIN"],["27244","AGRO DG"],["21307","AGRO GIBBERT"],["13205","AGRO ROAD TRANSPORTES RODOVIARIOS"],["24705","AGRO SAO LUIZ"],["17886","AGRO VELOZ 77"],["26189","AGROESSVEIN CEREALISTA"],["17309","AGROPECUARIA GRAO PARA"],["2798","AGROQUIMICA BRASINHA"],["28410","AGROSTONE COMERCIO E TRANSPORTE"],["16639","AGROTORTA TRANSPORTES"],["5064","AGROWALKER AVIACAO AGRICOLA E TRANSPORTES"],["26131","AGUETONI TRANSPORTES"],["4927","AGUIA 7"],["27071","AGUIA BRANCA"],["323","AGUIA TRANSPORTES"],["24989","AGUIA TRANSPORTES/RODOVIAGGIO"],["1088","AGUILASUL TRANSPORTES"],["1423","AJ BORGES"],["8519","AJ TRONCO TRANSPORTES"],["26864","AJL LOGISTICA E TRANSPORTE"],["18841","AJSR MONTAGEM E CALDEIRARIA"],["25579","AK TRANSPORTES"],["3930","ALASKA TRANSPORTES"],["17900","ALBAR COMERCIO E LOGISTICA"],["17937","ALBAR COMERCIO E LOGISTICA - FILIAL BA"],["9272","ALESSANDRA AKEMI TAKANO"],["26128","ALETA TEODORA ALGERSMA ALBERTS"],["28263","ALEXANDER AUGUSTO ERMELINDO"],["2923","ALEXSSANDRO ANDRE GOTTSCHALK"],["25360","ALFA LOGISTICA"],["26695","ALFA SOLUCOES E LOGISTICA"],["1370","ALI IMPLEMENTOS"],["27712","ALICAT LOGISTICA E TRANSPORTE"],["3888","ALIMENTOS BOTUCARAI"],["18924","ALIMENTOS DUAS MARIAS"],["23265","ALIS TRUCKS"],["4399","ALLAN MAICON DA SILVA"],["25188","ALLAS SOLUCOES LOGISTICAS"],["17578","ALLGORA LOG TRANSPORTES E LOCACAO"],["17652","ALLI TRANSPORTE"],["17699","ALLI TRANSPORTE AGREGADOS"],["27907","ALTERNATIVA"],["3066","ALUMINIOS CORSO"],["7872","ALUNES | A D DA SILVA COMERCIO DE FERRAGENS E FERRAMENTAS"],["8765","ALVESA"],["25596","ALVORADA TRANSPORTES"],["27480","AMADELLI ALIMENTOS"],["4746","AMAFIL"],["17348","AMAZONAS TRANSPORTES"],["3273","AMAZONFORT IMPLEMENTOS RODOVIARIO"],["26840","AMBICLEAN"],["28168","AMBLOG"],["172","AMERICAN BULL"],["9135","AMERICAN LOCACOES DE VEICULOS"],["24046","AMIFEC"],["28404","AMPERNET"],["23270","AMPERNET SERVICOS EM TECNOLOGIA"],["28066","ANA GUINCHOS E SERVICOS"],["26931","ANA KAROLINA HONORIO ROCHA"],["26964","ANDRE LUIS PEREIRA FANTI"],["27617","ANDRE MOREIRA"],["314","ANDREIS COMERCIO FRETE"],["8432","ANDREIS TRANSPORTES"],["316","ANDREIS TRR"],["20773","ANIBAL M DA COSTA MONTEIRO DE CASTRO"],["28001","ANINHA TRANSPORTES"],["28108","ANJOS TRANSPORTES"],["28482","ANNA BRAGA LOGISTICA"],["24558","ANNA CLAUDIA TEIXEIRA"],["27421","ANP TRANSPORTE"],["19998","ANR TRANSPORTES RODOVIARIOS"],["28492","ANSILIERO TRANSPORTES"],["25531","APARAS CASCAVEL"],["13381","APIARIOS ADAMS"],["2351","APPARICIO TRANSPORTES"],["25400","APR TRANSPORTES"],["24662","AR TRANSPORTES E LOGISTICA"],["8758","ARAMEBRAS INDUSTRIA COMERCIO IMPORTACAO E EXPORTACAO"],["1496","ARANAO TRANSPORTES RODOVIARIOS"],["4350","ARAUJO LOG"],["5570","ARBAZA ALIMENTOS"],["24035","ARBAZA ALIMENTOS - (INATIVO)"],["17289","ARDIGO TRANSPORTES"],["27646","ARIADNE LOPES"],["5011","ARLA NORTE"],["17904","ARMAC - FROTA LEVE - (INATIVO)"],["13457","ARMAC LOCACAO LOGISTICA E SERVICOS S.A."],["25516","ARMANI TRANSPORTES"],["25399","ART TRANSPORTES RODOVIARIOS"],["25070","ARTHUR E SARA TRANSPORTES"],["4451","ASAVEL TRANSPORTES"],["28192","ASLOG TRANSPORTES"],["17843","ASPENN"],["27818","ASR TRANSPORTES"],["18751","ASS TRANSPORTES"],["24076","ASSIS MATERIAIS PARA CONSTRUCAO"],["27640","ASTOLFI LOGISTICA"],["27663","ASTOLFI LOGISTICA - DAF"],["3008","ASTRAS"],["18051","ATACADO DO ALHO E HORIFRUTI"],["27376","ATIVIDADES MONTAGENS COMERCIAL"],["24667","ATLAS DO SUL TRANSPORTES E LOGISTICA"],["3690","ATOBA TRANSPORTES"],["27914","ATRHOL TRANSPORTES"],["27915","ATS - LOGISTICA"],["12386","ATUAL PNEUS - COMERCIO"],["26827","ATUAL PNEUS - FILIAL IJUI"],["26826","ATUAL PNEUS - FILIAL URUGUAIANA"],["26187","AUGUSTO CESAR TEODORO RODRIGUES"],["26129","AUGUSTO CEZAR TEODORO RODRIGUES"],["17288","AUTO POSTO HORIZONTE AZUL"],["25523","AUTO REBOQUE GUINCHOS 24H"],["25971","AUTO SOCORRO BMT"],["607","AUTO SOCORRO LUCCA JR"],["25783","AUTO SOCORRO NEVES"],["3517","AUTOLATINA TRANSPORTES"],["9314","AUTOMOBILE TRANSPORTES"],["17522","AUTOPORT TRANSPORTES E LOGISTICA"],["28146","AUTOTEC SOLUCOES RENOVAVEIS"],["13254","AVIDUS LOGISTICA"],["7339","AVILAN - JUNDIAI"],["7330","AVILAN - MATRIZ"],["7556","AVILAN - SANTA MARIA"],["7555","AVILAN - VIAMAO"],["12918","AVILAN TRANSPORTES E LOGISTICA LTDA - SAPUCAIA DO SUL"],["27692","AVM TRANSPORTES"],["3768","AZ SOLUCOES"],["517","AZ TRANSPORTES"],["8581","AZEVEDOLOG TRANSPORTES"],["25024","AZUL LOGISTICA"],["998","B2Y TRANSPORTES"],["26098","B3 LOGISTICA E TRANSPORTE"],["28831","B R A RESGATE"],["8866","B&R TRANSPORTES"],["23355","B. NUNES LOGISTICA"],["28645","BAGATINI TRANSPORTES"],["8546","BAGGIO & BAGGIO"],["17500","BALESTRIN TRANSPORTES"],["27030","BALMA BROKER REPRESENTACOES COMERCIAIS"],["9028","BALMAC BROKER TRANSPORTES"],["13425","BANCO PACCAR"],["20381","BARBIERI TRANSPORTES"],["24542","BARBIERI TRANSPORTES - FILIAL ITUPEVA"],["24590","BARBIERI TRANSPORTES - FILIAL TO"],["2839","BARRA LOG"],["2754","BARROS TRANSPORTES"],["3175","BARTHOLO TRANSPORTES"],["27128","BARU TRANSPORTES - CHAPECO"],["27122","BARU TRANSPORTES - VITORINO"],["27539","BAS SUL TRANSPORTES"],["13260","BATERCAP DISTRIBUIDORA DE ESCAPAMENTOS E PECAS"],["3157","BAUER TRANSPORTES"],["12374","BAZONI TRANSPORTES"],["9032","BBM S.A"],["25554","BC AGRO COMERCIO"],["3179","BDZ TRANSPORTES"],["28465","BEIRA RIO TRANSPORTES"],["26849","BEISA LOGISTICA E AGRONEGOCIOS"],["27988","BELLAVER"],["25296","BELLOBELLA COSMETICOS"],["26558","BELLUNO LOGISTICA E TRANSPORTES"],["27307","BELLUNO LOGISTICA E TRANSPORTES - FILIAL UBERLANDIA"],["25048","BELTRANS TRANSPORTES"],["2843","BENNTER ARGAMASSAS - CAMPO BOM"],["2857","BENNTER ARGAMASSAS - CANOAS"],["3448","BERNARDO R.C"],["26912","BERTINATTO MAQUINAS"],["8757","BERTUOL FERTILIZANTES"],["4587","BEVIANI TERCEIROS"],["2921","BEVIANI TRANSPORTES"],["27242","BF TRANSPORTES E SERVICOS"],["2941","BIANCHIN & AUGUSTO"],["24867","BIANCHINI LOGISTICA/PLASBIL"],["2412","BIANCHINILOG LTDA"],["26090","BIG LOG"],["8654","BINACIONAL PROVEDOR LOGISTICO"],["25182","BINHO TRANSPORTES E LOGISTICA"],["26745","BIOBRAS BIODIESEL"],["2457","BIOREPAR"],["26095","BIOTEC"],["27443","BIOTEC - AGREGADOS"],["8656","BIOWATTS ENERGIA"],["26970","BL2 TRANSPORTES"],["25252","BLD LOGISTICA"],["22506","BLESSED"],["5285","BLUCARGO TRANSPORTES RODOVIARIOS"],["26265","BMG FOODS"],["8575","BMG TRANSPORTES"],["7566","BMS LOGISTICA"],["27002","BNRV - BENTO GONCALVES TERCEIROS"],["26818","BNRV - JOINVILLE"],["26969","BNRV - JOINVILLE TERCEIROS"],["26738","BNRV - RECIFE"],["26974","BNRV - RECIFE TERCEIROS"],["26819","BNRV - SIMOES FILHO"],["26975","BNRV - SIMOES FILHO TERCEIROS"],["24941","BOEING LOGISTICA"],["28188","BORA TRANSPORTES"],["27353","BORGATO - FILIAL SINOP"],["17731","BORGATO MUDANCAS E TRANSPORTES"],["28298","BORTOLOTO IMPLEMENTOS RODOVIARIOS"],["2596","BR CENTER TRUCK - TK"],["26414","BR SERVICE"],["27500","BR TRACTOR LOCACAO E SERVICOS"],["17856","BRACO FORTE MECANICA E POSTO DE MOLAS"],["28360","BRANDAO TRANSPORTES"],["2424","BRASIL MIX"],["26296","BRASIL ROSSO - SMARTLOG"],["8810","BRASIL ROSSO TRANSPORTE DE CARGAS"],["24918","BRASIL TRANSPORTES"],["13235","BRASIL WAY LOGISTICA"],["1351","BRASILON"],["23553","BRASINTER PRODUTOS QUIMICOS"],["27028","BRASINTER PRODUTOS QUIMICOS - FILIAL ITU"],["24531","BRASINTER PRODUTOS QUIMICOS - FILIAL LONDRINA"],["13158","BRAVO LOGISTICA"],["28123","BRAVO SAUDE ANIMAL"],["9315","BREHM LOGISTICA"],["27410","BRENO SOARES"],["26883","BRILHANTE TRANSPORTES"],["27892","BRISCH TRANSPORTES"],["7360","BRITTO TRANSPORTES"],["28420","BRUNA VIEIRA DA SILVA"],["9304","BRUTO DISTRIBUIDORA"],["5128","BS TRANSPORTES"],["25223","BT14 TRANSPORTES"],["27302","BUCKLOG TRANSPORTES"],["25877","BUDEL TRANSPORTES"],["25878","BUDEL TRANSPORTES - AGREGADOS"],["3606","BUENO EXPRESS"],["22502","BUENO LOG"],["25408","BUFFON TRANSPORTES"],["4893","BUGRAO TRANSPORTES"],["27405","BULL LOG"],["2477","BUSINESS CONTABIL - TK"],["8808","BUTKA TRANSPORTES"],["13186","BUZIN TRANSPORTES E COMERCIO"],["24628","BVT CARGO - TRANSPORTE RODOVIARIO"],["27463","C & R TRANSPORTES"],["4425","C&A LOGISTICA"],["7357","C&S TRANSPORTES"],["13101","C. V. P. TRANSPORTES NACIONAL E INTERNACIONAL"],["4642","C.H.CAMANHO"],["27264","C.R. TRANSPORTES E LOGISTICA"],["25743","C.VALE"],["28322","C.Y.L. TRANSPORTES"],["2617","CAC - TK"],["18955","CAFE AMAMBAI"],["9147","CAGT TRANSPORTES"],["13459","CAIMAN TRANSPORTES"],["4450","CAIOBA AUTOMOVEIS"],["4452","CAIOBA F. DOURADOS"],["3876","CAIOBA MOTOCICLETAS"],["3877","CAIOBA TRUCKS"],["27267","CAIOBA TRUCKS - FILIAL CHAPADAO DO SUL"],["24868","CAIOBA TRUCKS - FILIAL TRES LAGOAS"],["9050","CAIOBA VEICULOS"],["24075","CAIROL TRANSPORTES"],["1114","CAIXA RAPIDA"],["13507","CALCARIO FOSCARINI"],["27218","CALITA GABRIELLY DOS SANTOS"],["4429","CAMAGRIL-ASSIS"],["3940","CAMAGRIL-CAMP.MOURAO"],["3942","CAMAGRIL-D.VIZINHOS"],["3943","CAMAGRIL-GOIOERE"],["3935","CAMAGRIL-MARINGA"],["3931","CAMAGRIL-MATRIZ"],["3937","CAMAGRIL-MEDIANEIRA"],["3934","CAMAGRIL-PALOTINA"],["3936","CAMAGRIL-PATO BRANCO"],["3941","CAMAGRIL-REALEZA"],["3933","CAMAGRIL-TOLEDO"],["3938","CAMAGRIL-UBIRATA"],["2927","CAMARGO TRANSPORTES"],["26965","CAMILA KLIEMANN LIRA"],["28591","CAMPINENSE TRANSPORTE"],["8962","CANARO TRANSPORTES"],["27187","CANDIDO REIS TRANSPORTES"],["27067","CANTU"],["27138","CANTU - FILIAL CASCAVEL"],["27132","CANTU - FILIAL CHAPECO"],["27240","CANTU - FILIAL CUIABA"],["27235","CANTU - FILIAL CURITIBA"],["27133","CANTU - FILIAL GOVERNADOR CELSO RAMOS"],["27150","CANTU - FILIAL LONDRINA"],["27239","CANTU - FILIAL LUCAS DO RIO VERDE"],["27151","CANTU - FILIAL SAO JORGE"],["27238","CANTU - FILIAL SAO PAULO"],["27137","CANTU - MATRIZ VITORINO"],["26591","CANYONLOG"],["19571","CAPA - CENTRO DE APOIO E PROMOCAO DA AGROECOLOGIA"],["19628","CAPITAL LOGISTICA E TRANSPORTES"],["25491","CAPITAL RECAPAGEM DE PNEUS EIRELI"],["24198","CAPPELLETTO TRANSPORTES"],["3590","CARAMORI"],["5314","CARAMORI - TRANSFILHO"],["28261","CARDEAL TRANSPORTES"],["2979","CARGO EXPRESS"],["1336","CARGOMODAL TRANSPORTES"],["24686","CARLINHOS DIESEL"],["26061","CARON TRANSPORTES E LOGISTICA"],["4880","CARRARO - CONSORCIO"],["128","CARRARO SEGUROS"],["2409","CARRUBA IMPORTACAO - DESATIVADA"],["2398","CARRUBBA IMPORTACAO"],["27791","CARSTEN - AGREGADOS"],["24802","CARVALHO TRANSPORTADORA"],["5642","CARVALIMA SOL"],["2756","CARVALIMA TRANSPORTES"],["8798","CARVAO IRMAOS MUSSKOPF"],["24639","CASA DO CIMENTO"],["24769","CASA DO QUEIJO"],["27182","CASA LIMPA TRANSPORTES"],["26002","CASAGRANDE TRANSPORTES"],["2452","CASAGRANDE TRANSPORTES - (INATIVO)"],["28371","CASAS DA AGUA"],["2916","CASTELO"],["26270","CASTRO & CARVALHO TRANSPORTES"],["28385","CATALISA BRASIL"],["27090","CATARINA SOLUCOES LOGISTICAS"],["4825","CATTO COMERCIO"],["24638","CAVA TRANSPORTES"],["25148","CAVALHEIRO LOGISTICS"],["25255","CBS TRANSPORTES"],["5422","CCB COATINGS S/A"],["1468","CCO VMAIS"],["13545","CD 2 EQUIPAMENTOS INDUSTRIAIS"],["4601","CDC CARGAS"],["12466","CDLSP TRANSPORTES"],["8649","CECHINEL TRANSPORTES"],["5187","CEMASS TRANSPORTES"],["2359","CENTRAL DE FRETES"],["27283","CENTRAL DE TRANSPORTES"],["17980","CENTRAL LOG TRANSPORTES"],["26560","CENTRO OESTE LOG TRANSPORTES"],["3111","CEOLIN TRANSPORTES"],["26482","CEREALISTA BANDEIRA"],["5375","CEREALISTA MARKUS LTDA"],["8665","CEREALISTA SAO MATEUS"],["13536","CEREALISTA STEIN"],["27415","CEU AZUL TRANSPORTES"],["3253","CFG MOBILIDADE E LOCACAO"],["25866","CHAPADA PARK"],["18348","CHAYA TRANSPORTES"],["26936","CHRISTOPHER RAMOS DE OLIVEIRA"],["28182","CHRISTYAN LEONARDO SANTOS"],["3097","CIMECAL"],["13265","CIMENTEC"],["3920","CIMENTUS"],["27125","CINCOS TRANSPORTES"],["25624","CITA TRANSPORTES"],["26835","CJK COMERCIO DE ALIMENTOS"],["26981","CJK COMERCIO DE ALIMENTOS - (INATIVO)"],["27054","CKL TRANSPORTES"],["592","CLAITON SCHROEDER"],["6254","CLC MARASCHIN"],["8487","CLICKLOG"],["26670","CLOUD4 TRANSPORTES (PENTEST)"],["2656","COCARI - MARIALVA"],["27042","COCARI - MARIALVA 2"],["2671","COCARI - SEDE MATRIZ"],["2652","COCARI - SHOPPING RURAL"],["2674","COCARI - UNIDADE BENEFICIAMENTO DE CAFE"],["2655","COCARI - UNIDADE II ENTREPOSTO DE MANDAGUARI"],["2625","COCARI AQUIDABAN"],["2626","COCARI BOM SUCESSO"],["2629","COCARI BORRAZOPOLIS"],["2630","COCARI CAIXA DE SAO PEDRO"],["2631","COCARI CAMBIRA"],["2633","COCARI CAMPO ALEGRE DE GOIAS"],["2634","COCARI CAMPO ALEGRE DE GOIAS II"],["3756","COCARI CATALAO"],["2635","COCARI CENTRO TECNOLOGICO"],["2637","COCARI COROMANDEL"],["2638","COCARI CRISTALINA"],["2639","COCARI CRISTALINA II"],["2640","COCARI CRUZMALTINA"],["2641","COCARI FABRICA DE RACAO"],["2642","COCARI FAXINAL"],["2643","COCARI FIACAO DE ALGODAO"],["2644","COCARI FOMENTO AVES"],["3283","COCARI GODOY MOREIRA"],["2645","COCARI GUARDA-MOR"],["3544","COCARI IMBITUVA"],["2646","COCARI IMBITUVA II"],["2647","COCARI IPAMERI"],["2648","COCARI ITAMBE"],["2649","COCARI IVAI"],["2650","COCARI JANDAIA DO SUL"],["3760","COCARI JANDAIA DO SUL II"],["2651","COCARI KALORE"],["2653","COCARI LUNARDELLI"],["2654","COCARI MANDAGUARI"],["2657","COCARI MARILANDIA DO SUL"],["2658","COCARI MARUMBI"],["2659","COCARI NOVO ITACOLOMI"],["2660","COCARI ORIZONA"],["2661","COCARI ORTIGUEIRA II"],["2662","COCARI PARACATU"],["4885","COCARI PATO DE MINAS"],["3758","COCARI PIRACANJUBA"],["2663","COCARI PLACA LUAR"],["2664","COCARI PONTA GROSSA"],["4886","COCARI PONTA GROSSA II"],["4887","COCARI PRUDENTOPOLIS"],["2665","COCARI RIO BRANCO DO IVAI"],["2666","COCARI ROSARIO DO IVAI"],["2667","COCARI SANTO ANTONIO DO RIO VERDE"],["2668","COCARI SAO JOAO D ALIANCA"],["2669","COCARI SAO LUIZ"],["2670","COCARI SAO PEDRO DO IVAI"],["2672","COCARI SILVANIA"],["3282","COCARI TEIXEIRA SOARES"],["2636","COCARI TRANSP REVEND RETALHISTA DE COMBUSTIVEIS"],["3759","COCARI UBP - UNIDADE DE BENEFICIAMENTO DE PESCADO"],["2673","COCARI UBS FAXINAL"],["13134","COESUL-CONSTRUTORA EXTREMO SUL"],["3898","COLARI"],["28399","COLISA ARTEFATOS DE PAPEL"],["1144","COLLI BIKE"],["9009","COLLI BIKE - ADMINISTRATIVO"],["9008","COLLI BIKE - COMERCIAL"],["27666","COMANDO LOG TRANSPORTES - FILIAL"],["27690","COMANDO LOG TRANSPORTES - MATRIZ"],["2391","COMANDO TRANSPORTES"],["27518","COMAZI"],["27540","COMAZI - FILIAL ARAGUAINA/TO"],["27606","COMAZI - FILIAL BETIM/MG"],["27533","COMAZI - FILIAL CUIABA/MT"],["27537","COMAZI - FILIAL PALMAS/TO"],["25969","COMBER BIOMASSA"],["26033","COMBER BIOMASSA - FILIAL DF - (INATIVO)"],["26034","COMBER BIOMASSA - FILIAL MG"],["26036","COMBER BIOMASSA - FILIAL MS"],["26037","COMBER BIOMASSA - FILIAL MT"],["26032","COMBER BIOMASSA - FILIAL TO"],["25963","COMBER EUCATECA FLORESTAL"],["26039","COMBER EUCATECA FLORESTAL - FILIAL ALTO ARAGUAIA-MT"],["26040","COMBER EUCATECA FLORESTAL - FILIAL ITIQUIRA-MT"],["26041","COMBER EUCATECA FLORESTAL - FILIAL PRATA-MG"],["25968","COMBER FLORESTAL - TO"],["24381","COMBER LOGISTICA"],["24982","COMBER LOGISTICA FILIAL - MG"],["25257","COMBER LOGISTICA FILIAL - MS"],["25127","COMBER LOGISTICA FILIAL - MT ALTO ARAGUAIA - (INATIVO)"],["25153","COMBER LOGISTICA FILIAL - MT RONDONOPOLIS"],["25258","COMBER LOGISTICA FILIAL - SC"],["25259","COMBER LOGISTICA FILIAL - SP"],["25260","COMBER LOGISTICA FILIAL - TO"],["17827","COMERCIAL ESMERALDA"],["26675","COMERCIAL ROMAJU"],["9287","COMERCIAL SANTA FE"],["25177","COMERCIO BG"],["28107","COMERCIO E TRANSPORTE DE FRUTA"],["12926","COMMERCE LOG"],["26495","COMTRASIL"],["17534","CONCEITO BRASIL ENGENHARIA"],["28131","CONCEITO BRASIL PRE-FABRICADOS"],["27263","CONCI TRANSPORTES"],["6229","CONNECTION TURISMO E TRANSPORTES"],["13206","CONQUISTA COMERCIO DE PECAS E ACESSORIOS"],["13207","CONSMAR CONSTRUTORA CIVIL"],["24804","CONSORCIO NACIONAL BRISA"],["28603","CONSTRUCASA"],["7567","CONSTRUMELLO"],["7444","CONSTRUTORA BRAGA"],["26880","CONSTRUTORA HELMO"],["25792","CONSTRUTORA KANDIO"],["26134","CONSTRUTORA TRIPOLONI"],["4956","CONTE SOLAR"],["3062","CONTINUA LOG"],["2902","CONTINUA LOG FILIAL"],["26749","CONTREL CONSTRUCOES"],["27894","COOMAP"],["8436","COOPERCARGA - FROTA LEVE"],["7356","COOPERCARGA LOGISTICA"],["8858","COOPERCARGA LOGISTICA - FILIAL"],["7583","COOPERCARGA S/A - CANOAS"],["5018","COOPERCARGA TRUCK S"],["653","COOPERTRAS"],["17353","COOTRASUL"],["794","COPACOL"],["5652","COPADUBO TRANSPORTES"],["28262","COPERCANA"],["26877","COPROSSEL"],["27600","CORAL LOGISTICA"],["26548","CORAL TRANSPORTES"],["27435","CORDIAL ALIMENTOS"],["27585","CORDIAL LOG - ARAQUARI"],["28440","CORDIAL LOG - FROTA LEVE"],["27436","CORDIAL LOG - FROTA PESADA"],["27587","CORDIAL LOG - JAGUARUNA"],["8484","CORELOG"],["1346","CORPLIFE"],["932","CORRETORA DE SEGUROS GUERRA BRASIL"],["5342","CORRETORA DE SEGUROS GUERRA BRASIL - CONSORCIOS"],["1089","COSTA & MAMANN"],["1112","COSTA & MAMANN - 2"],["27116","COSTA & MONFREDINI TRANSPORTES"],["26813","COSTA EXPRESS"],["27790","COTRIGUACU"],["27329","COVEZI"],["27523","COVEZI - FILIAL ANAPOLIS/GO"],["27510","COVEZI - FILIAL ARAGUAINA/TO"],["27522","COVEZI - FILIAL BRASILIA/DF"],["27509","COVEZI - FILIAL GURUPI/TO"],["27516","COVEZI - FILIAL LUZIANIA/GO"],["27526","COVEZI - FILIAL MACAPA/AP"],["27517","COVEZI - FILIAL MARABA/PA"],["27515","COVEZI - FILIAL MARITUBA/PA"],["27525","COVEZI - FILIAL MINEIROS/GO"],["27511","COVEZI - FILIAL PALMAS/TO"],["27513","COVEZI - FILIAL PORTO VELHO/RO"],["27508","COVEZI - FILIAL RIO VERDE/GO"],["27512","COVEZI - FILIAL VILHENA/RO"],["2443","COZAPI TRANSPORTES"],["18247","CREPALDI TRANSPORTES"],["25780","CRISSIL TRANSPORTES"],["26561","CRISTAL AZUL"],["22184","CRISTAL SETE VIDROS TEMPERADOS"],["22189","CRISTALSETE TRANSPORTE E LOGISTICA"],["3057","CRJ LOGISTICA"],["3351","CROSS E FREITAS"],["4773","CS CORRETORA DE CEREAIS"],["2752","CSI FOODS DISTRIBUIDORA DE ALIMENTOS"],["27794","CTA SMART"],["28134","CUNHA COMERCIO"],["26112","CV REPRODUCAO BOVINA"],["9109","CVA TRANSPORTES"],["25952","CW3 TRANSLOG"],["27898","D & M ARARAS"],["27994","D J TRANSPORTES - DAVID TURISMO"],["5058","D&F LOG GESTAO LOGISTICA LTDA"],["26132","D-XIS COMERCIO E TRANSPORTES"],["27050","D. ZENI CAMINHOES"],["5019","D.C. TRANSPORTES"],["8647","DA SILVA TRANSPORTES"],["27940","DA TERRA"],["12916","DAF CAMINHOES BRASIL INDUSTRIA"],["3773","DAGOSTINI TRANSPORTE"],["24636","DAGRO LOG"],["13193","DAGRO TRANSPORTES E LOGISTICA"],["832","DAIRYLOG TRANSPORTES"],["17394","DAL SANTO TRANSPORTES"],["17503","DAL SANTO TRANSPORTES - FILIAL PARANA"],["26942","DALLA VALLE TRANSPORTES"],["13539","DALMO TRANSPORTES DE CARGAS"],["26551","DANIELY ALESSANDRA ALVES DOS SANTOS"],["24750","DANJOS ALIMENTOS"],["8860","DARCY PACHECO SOLUCOES DE PESO"],["24896","DAS NEVES NUTRICAO ANIMAL"],["26018","DAUDT LOGISTICA"],["8935","DC LOG EXPRESS"],["2561","DC LOGISTICA"],["24581","DCASTRO LOGISTICA"],["17379","DEB INSUMOS AGRICOLAS"],["4558","DECOLI CARGO"],["27899","DEL18 TRANSPORTES"],["7568","DELAR TRANSPORTE E LOCACAO"],["4403","DELASARE TRANSPORTES"],["17542","DELLMAR TRANSPORTES"],["24697","DELLMAR TRANSPORTES - FILIAL SP - DAF"],["26922","DELTA SERVICOS E TRANSPORTES"],["3203","DELTEX TRANSPORTES"],["3592","DENCKOIL"],["4521","DENOIR TRANSPORTES"],["3047","DESPACHANTE PAGANI"],["27266","DESTERRO TRANSPORTES"],["25524","DESTRO COMERCIO DE ALIMENTOS"],["26097","DEXLOG"],["28552","DG ART SOLUCOES"],["23260","DGRANEL TRANSPORTES E COMERCIO"],["19040","DI CANALLI COMERCIO"],["27417","DI CANALLI COMERCIO - (INATIVO)"],["27613","DIALOGO LOGISTICA"],["22842","DIAMOND LOG TRANSPORTES"],["26304","DIBEL LOGISTICA"],["24094","DICAVE"],["24834","DICAVE - FILIAL ARAQUARI"],["24841","DICAVE - FILIAL BLUMENAU"],["24837","DICAVE - FILIAL CACADOR"],["24831","DICAVE - FILIAL CHAPECO"],["24833","DICAVE - FILIAL CONCORDIA"],["24832","DICAVE - FILIAL ICARA"],["24830","DICAVE - FILIAL LAGES"],["24838","DICAVE - FILIAL MAFRA"],["24839","DICAVE - FILIAL PALHOCA"],["24836","DICAVE - FILIAL RIO DO SUL"],["24842","DICAVE - FILIAL SAO MIGUEL DO OESTE"],["24840","DICAVE - FILIAL TUBARAO"],["24835","DICAVE - FILIAL VIDEIRA"],["3058","DICER"],["27713","DICIPLAN EMBALAGENS"],["25810","DIEGO SEBASTENES BARBOSA MARTINS"],["27492","DIFAL - OPERACAO COMERCIAL"],["26874","DIFAL ALIMENTOS"],["27356","DIFAL ALIMENTOS - FILIAL MARINGA"],["4401","DIOGO BRAMBILA"],["27204","DIOGO VIANA CORDEIRO"],["28093","DIP.LOG"],["20785","DISCO SERVICOS"],["23277","DISPAVET SOLUCOES VETERINARIAS"],["5579","DISTRIBUIDORA ARRAIS"],["27027","DISTRIBUIDORA CELEST"],["3272","DISTRIBUIDORA DE BEBIDAS GM"],["8566","DISTRIBUIDORA REIS"],["5189","DISTRIBUIDORA SANTA LUCIA"],["3915","DIZA TRANSPORTES"],["18990","DK TRANSPORTES"],["28467","DL INDUSTRIA QUIMICA"],["27193","DL LOGISTICA"],["3288","DL TRANSPORTES"],["26559","DL TRANSPORTES - DAF"],["790","DLM TRANSPORTES LTDA"],["28030","DLT TRANSPORTES"],["22941","DN TRANSPORTADORA - (ABASTECIMENTO)"],["27711","DN TRANSPORTADORA - (PEDAGIO)"],["2676","DNC PAPEL"],["4359","DO PRADO TRANSPORTES"],["25393","DOBRADEIRAS SUZIM"],["3730","DOGA LOGISTICA E TRANSPORTES"],["27993","DOIS RIOS TRANSPORTES"],["17918","DOMINIO LOG TRANSPORTES E LOGISTICA"],["26319","DOMO GESTAO DE EMPRESAS"],["27045","DRIFER TRANSPORTES"],["5379","DRUL GROUP LTDA"],["3939","DT TRANSPORTES"],["18794","DTL EXPRESSO E LOGISTICA"],["4432","DU DIGO DESCARTAVEIS"],["26770","DU GREGORIO COMERCIO E TRANSPORTES"],["1100","DUOLOG TRANSPORTES"],["8717","DUPLA VIA CARGAS E TRANSPORTES"],["3965","DUPONT DISTRIBUIDORA"],["5149","DUPONT DISTRIBUIDORA TERCEIROS"],["25744","DURLICOUROS"],["4564","DUX TRUCKING"],["27700","E C DA SILVA TRANSPORTES - (ABASTECIMENTO)"],["28096","E C DA SILVA TRANSPORTES - (PEDAGIO)"],["26564","E F BONETTI TRANSPORTES"],["24554","E R TRANSPORTES"],["8372","E T N TRANSPORTES"],["24789","E.R.S. TRANSPORTES"],["25144","EA TRANSPORTES E LOGISTICA"],["26235","EB TRANSPORTES"],["2322","EBMAC TRANSPORTES"],["27064","ECOLOG AMBIENTAL"],["28418","ECOLOGICA OXIGENIO"],["2751","EDILOG LOGISTICA"],["2917","EDINI TRANSPORTES"],["18137","EDINI TRANSPORTES - TERCEIROS"],["12389","EDUAL TRANSPORTES"],["27675","EDUARDO HENKE"],["13250","EDUARDO MASSUIA MARTINS RIBEIRO"],["3101","EFATHA"],["3944","EHLC TRANSPORTES"],["23256","ELDORADO CARGAS"],["4348","ELENZA"],["26875","ELETROMIL"],["1333","ELEVARE TRANSPORTADORA"],["26731","ELM TRANSPORTES"],["1489","ELOINI ANTUNES DOS SANTOS EIRELI"],["26844","ELT TRANSPORTES"],["5403","EMBALPLAST"],["26026","EMBATAL - EMBALAGENS TANGARA"],["25569","EMDA TUR"],["24955","EMF LOGISTICA"],["3104","EMPILHASUL"],["17381","EMPREENDIMENTOS RODEIRO"],["17687","EMPREENDIMENTOS RODEIRO - FILIAL CURVELO"],["17508","EMPREENDIMENTOS RODEIRO - FILIAL SP"],["26457","EMPREENDIMENTOS RODEIRO - FILIAL TRES MARIAS"],["27014","EMPRESA FICTICIA"],["27017","EMPRESA FICTICIA_FILIAL_2"],["27127","ENAVIS"],["3849","ENG LOG"],["27680","EOS LOGISTICA INTEGRADA"],["7372","EPG TRANSPORTES"],["9108","EPOKA - TRANSPORTES FROTA LEVE"],["9105","EPOKA - TRANSPORTES RODOVIARIOS"],["24027","EQUIPE FERAS DA ESTRADA TRANSPORTE E LOGISTICA"],["23995","ER TRANSPORTE RODOVIARIO"],["5532","ES AGROPECUARIA"],["25213","ESPANSUL TRANSPORTES"],["26888","ESPER STORE"],["27999","ESTRELA GRANDE"],["17390","ESTRELA LOGISTICA"],["2369","ETHOS TRANSPORTES"],["27676","EULIVIO TRANSPORTES"],["4427","EUROPAN ALIMENTOS"],["5164","EUROVIDROS CAMBORIU"],["28312","EVANIR TRANSPORTES"],["26999","EVR TRANSPORTES"],["4447","EXCELLENCE TRANSPORTES"],["27124","EXPORTADORA SAO FRANCISCO"],["27920","EXPRESSO ALVORADA"],["3706","EXPRESSO CONCORDIA"],["3719","EXPRESSO CONCORDIA - AGREGADOS"],["7540","EXPRESSO DESCALVADO"],["27019","EXPRESSO EJL"],["3671","EXPRESSO GABRIEL"],["24897","EXPRESSO GERACAO TRANSPORTES"],["24677","EXPRESSO GOIAS - ANP"],["24678","EXPRESSO GOIAS - BSB"],["24676","EXPRESSO GOIAS - GNA"],["24544","EXPRESSO GOIAS - GYN"],["17588","EXPRESSO GONCALVES TRANSPORTES"],["4409","EXPRESSO HAAST LOG"],["7638","EXPRESSO LEOMAR"],["2819","EXPRESSO LOG"],["13042","EXPRESSO NACIONAL"],["27758","EXPRESSO NEPOMUCENO"],["23643","EXPRESSO NOVA LUZ"],["3459","EXPRESSO NOVA SANTA RITA"],["3508","EXPRESSO NOVA SANTA RITA TRANSPORTES"],["3435","EXTREMO SUL TRANSPORTES"],["24919","EZ TRANSPORTES"],["25815","F5 DIAMANTE TRANSPORTES"],["27672","F A HAAS"],["13264","F F TRANSPORTES E LOGISTICA"],["26846","F&G EXPRESS"],["26847","F&G EXPRESS - TERCEIROS"],["27467","F. BATISTA DOS SANTOS"],["25553","FABIO DE JESUS RODRIGUES DE OLIVEIRA"],["26963","FABIOLA RAQUEL CALLAI"],["26648","FALA MOCADA REPRESENTACOES"],["13400","FAM LOCACAO COMERCIO E TRANSPORTES"],["28016","FAMAIS"],["8912","FAMILIA DO GAS COMERCIO"],["26135","FANTOMA TRANSPORTES"],["28095","FARDIER"],["8609","FARIAS ALIMENTOS"],["9005","FARIAS ALIMENTOS - FILIAL"],["14938","FARIAS E CAVALHEIRO"],["17660","FARINHA MANIVA INDUSTRIA DE ALIMENTOS"],["24942","FAST SOLUCOES EM TRANSPORTES E LOGISTICA"],["5491","FATRAN TRANSPORTES"],["28214","FAVARIN LOGISTICA"],["28450","FB TRANSPORTADORA"],["2989","FC TRANSPORTES"],["25522","FC TRANSPORTES E LOGISTICA"],["24529","FDC TRANSPORTES DE CARGAS LTDA"],["3446","FELIPE ANTONIO BATISTA"],["8497","FELIPE SAIBRO DOMINGOS"],["28193","FELIZARDO ARQUITETURA E ENGENHARIA"],["27901","FERMAT INDUSTRIA"],["12882","FERNANDES AMADEU"],["26980","FERREIRA & FRANCA TRANSPORTES"],["25786","FERTILIZAN COMEX"],["25142","FERTRAN TRANSPORTES"],["3235","FETRANSUL"],["4875","FGC TRANSPORTES"],["22923","FIBRA FORTE COMERCIAL"],["25979","FIBRA FORTE COMERCIAL - TERCEIROS"],["27185","FIGUEIREDO BERTUZZO TRANSPORTES"],["3284","FILIPAK TRANSPORTES"],["27140","FINATTO GESTAO DE PNEUS"],["25052","FIOR TRANSPORTES"],["3176","FIX-HOSPITALAR"],["3545","FJC LOG TRANSPORTES"],["26820","FK TRANSPORTE"],["26287","FLASHBR TRANSPORTE"],["24795","FLEX LOG"],["17883","FLORAIS TRANSPORTES"],["28483","FLORESTA LOGISTICA"],["3722","FLUSS COMERCIO"],["13456","FLX TRANSPORTES"],["28557","FM & F"],["5721","FONTANELLA LOGISTICA"],["26655","FONTANELLA MULTIMODAL"],["7429","FONTANELLA TERRAPLANAGEM"],["5639","FONTANELLA TRANSP. RODOVIARIO DE CARGAS"],["17689","FONTANELLA TRANSPORTES"],["25244","FOOD LOG TRANSPORTES"],["12474","FORMULA FLEET"],["24545","FORTAGRO TRANSPORTES"],["12925","FORTE GESSO E PERFIS"],["20314","FORTE MINAS IMPLEMENTOS RODOVIARIOS"],["28501","FORTHE DISTRIBUIDORA SOLAR"],["7358","FORTPAR"],["26904","FOTUS ENERGIA SOLAR"],["27674","FOURSEC SOLUCOES EM SEGURANCA"],["27426","FRAISUL TRANSPORTES"],["8547","FRANCISCA TRANSPORTES E LOGISTICA"],["9103","FRANCISCO BENEDITO ALVES"],["28609","FRANCO CASTILHO & CASTILHO"],["24647","FRANGO DELICIA"],["7569","FRANGO SABOR CAIPIRA LTDA"],["4433","FRANGOS PIONEIRO"],["4646","FRATUS TRANSPORTES"],["26803","FREELOG - (ABASTECIMENTO)"],["27275","FREELOG - (PEDAGIO)"],["1344","FREIRE PLANTAS & CIA"],["26102","FRIANA FRIGORIFICO ANA CAROLINA"],["17877","FRIBON AVIATION - FILIAL PRIMAVERA DO LESTE"],["17878","FRIBON FERTILIZANTES - BARCARENA"],["17811","FRIBON TRANSPORTES"],["27059","FRIBON TRANSPORTES - BA"],["17875","FRIBON TRANSPORTES - FILIAL LUIS EDUARDO MAGALHAES"],["17874","FRIBON TRANSPORTES - FILIAL SAO LUIS"],["26035","FRIBON TRANSPORTES - FILIAL UBERLANDIA"],["4449","FRIENDS TRANSPORTES"],["24031","FRIENDSHIPS SERVICOS DE APOIO A EMPRESAS"],["1363","FRIGODIL"],["20399","FRIGORIFICO CALLEGARO"],["24992","FRIGORIFICO D'PERONE"],["27278","FRIOLACK"],["27115","FRIOS PARANA"],["8514","FRITZ EXPRESS"],["2358","FRIZON TRANSPORTES"],["27114","FROZENFOODS"],["28407","FRP TRANSPORTES"],["25247","FRUMAR FRUTOS DO MAR - FILIAL DF"],["25245","FRUMAR FRUTOS DO MAR - FILIAL PASSO FUNDO"],["25248","FRUMAR FRUTOS DO MAR - FILIAL PR"],["27822","FRUMAR FRUTOS DO MAR - FILIAL RS"],["25249","FRUMAR FRUTOS DO MAR - FILIAL SC"],["25246","FRUMAR FRUTOS DO MAR - FILIAL SP"],["25207","FRUMAR FRUTOS DO MAR - MATRIZ"],["1099","FRUTANA"],["19818","FRUTTICIPRI"],["4428","FS TRANS"],["8766","FURLANHOL TRANSPORTES"],["13208","FUSEL COMPANY"],["9257","FV UNION ATACADO"],["20302","FVD - LOGISTICA E TRANSPORTE"],["27847","G1 TRANSPORTES"],["22195","G2 LOGISTICA INTEGRADA"],["3665","G2LOG"],["24715","G5 SOLUCAO LOGISTICA E TRANSPORTES - FILIAL MG"],["24534","G5 SOLUCOES LOGISTICA E TRANSPORTES"],["24716","G5 SOLUCOES LOGISTICA E TRANSPORTES - FILIAL MT"],["24718","G5 SOLUCOES LOGISTICA E TRANSPORTES - FILIAL SP"],["8878","G6 TRANSPORTES"],["3003","G & R TRANSPORTES"],["17730","G M SCHWANCK EMPREENDIMENTOS IMOBILIARIOS"],["17767","G UM TRANSPORTES"],["5561","G. M. SINALIZACOES"],["2977","G. PICCOLI TRANSPORTES"],["26366","G.A. MORENO"],["13157","G.G. TABACOS"],["24865","G.S. LOGISTICA"],["1141","GADAL"],["18559","GALDINO TRANSPORTES"],["8733","GALDINO TRANSPORTES | TERCEIROS"],["5615","GALILEU TECNOLOGIA"],["1194","GALINARI TRANSPORTES"],["26509","GARBERG TRANSPORTES E LOGISTICA"],["8489","GARBUIO TRANSPORTES"],["7424","GARCIA & LOPES"],["8744","GAS 10"],["27255","GAS TRANSPORTES"],["3922","GASPAROTTO TRANSPORTES"],["26215","GATTO LOG"],["17829","GAZZIERO TRANSPORTES"],["8471","GAZZO TRANSPORTES"],["26083","GB ENGENHARIA"],["4444","GCA SOLUCOES"],["3781","GCL - WT TECNOLOGIA GESTAO E ENERGIA"],["5343","GD LOGISTICA"],["26644","GERARAGRO SOLUCOES EM AGRONEGOCIOS"],["28247","GESSO + CARAGUA"],["17347","GEWEHR TRANSPORTES"],["18843","GGB CONSULTORIA"],["24084","GGFT"],["24602","GGFT - FILIAL AM"],["24578","GGFT - FILIAL BA"],["24603","GGFT - FILIAL CE"],["24605","GGFT - FILIAL GO"],["24579","GGFT - FILIAL MG"],["24577","GGFT - FILIAL SP"],["503","GHELERE TRANSPORTES"],["17481","GHELERE TRANSPORTES - DAF"],["3750","GIGLIOTTI TRANSPORTES"],["3897","GK FROTA"],["27453","GL MOVEIS E EXPOSITORES"],["27637","GLEYDSON MARASSI MOREIRA TRANSPORTES"],["13546","GLOBAL COMERCIO ATACADISTA E LOGISTICA"],["3655","GLOBAL LOG"],["3356","GLOBAL SERVICOS"],["24585","GLOBAL TRANSPORTES"],["17817","GLOBOAVES SAO PAULO AGROAVICOLA"],["3736","GLOBOPISO TRANSPORTES"],["17607","GM ENGENHARIA E TRANSPORTES"],["4490","GMAD CAMPO GRANDE"],["22170","GMAD CHAPECOMP SUPRIMENTOS PARA MOVEIS"],["1154","GMAX LOGISTICA"],["3735","GMLOG TRANSPORTES"],["25240","GMLOG TRANSPORTES - DAF"],["17619","GNT TRANSPORTES"],["3919","GO LOG TRANSPORTES"],["8954","GOBOR TRANSPORTE E LOGISTICA"],["24959","GODI TRANSPORTES"],["27820","GOIS TRANSPORTE"],["27481","GOLD CARGO TRANSPORTES"],["27561","GOLD CITRUS"],["27965","GOLD TRANSPORTES"],["4402","GOLDMAN SOLUCOES"],["27720","GP BRASIL TRANSPORTES"],["26957","GP TRANSPORTES"],["24819","GPLAS INDUSTRIA E COMERCIO DE PLASTICOS"],["26858","GR TRANSPORTE - J M CRIVILIN"],["26694","GR TRANSPORTE RODOVIARIO DE CARGAS"],["3682","GRAN PETRO"],["28395","GRANUS LOGISTICA"],["13092","GRAO 1000"],["7361","GRATIVOL"],["17807","GRAXA TRANSPORTES"],["28068","GREEN LOG TRANSPORTES"],["3258","GREENVALE - SP - EMPRESA 3"],["452","GREENVALE -MATRIZ"],["25032","GRIPI II ESPORTES E TRANSPORTES"],["25116","GRUN TRANSPORTES E LOGISTICA"],["24914","GRUPO ACL CARGO"],["5414","GRUPO ALP - BESSEGA E MARSON"],["5417","GRUPO ALP - BESSEGA E MARSON AGREGADOS"],["5378","GRUPO ALP - BRUCKER"],["25583","GRUPO ALP - BRUCKER AGREGADOS"],["28335","GRUPO ALP - RODOFAMA"],["28336","GRUPO ALP - RODOFAMA AGREGADOS"],["3863","GRUPO BRENEX"],["24082","GRUPO DAGO"],["24645","GRUPO DAGO UN CRICIUMA"],["3150","GRUPO EFA ENERGY"],["27282","GRUPO EXTREMO"],["28285","GRUPO GR LOG"],["4448","GRUPO IMEC"],["19627","GRUPO IMEC - FROTA LEVE"],["5663","GRUPO JHD"],["2749","GRUPO LUZ"],["13402","GRUPO MADERO"],["25653","GRUPO NOBRE"],["5157","GS3 LOG"],["3169","GSP LOG TRANSPORTES"],["28635","GT SOLUCOES LOGISTICAS"],["8366","GTF"],["25827","GTS TRANSPORTES"],["25884","GTS TRANSPORTES - FILIAL PE"],["25882","GTS TRANSPORTES - FILIAL PR"],["25883","GTS TRANSPORTES - FILIAL SP"],["26833","GUARAPARI - PARAISO"],["27469","GUARDANAPOS PEROLA"],["8620","GUEPARDO"],["27896","GUERDAN TRANSPORTES"],["8633","GUERRA IMPLEMENTOS - FILIAL CAXIAS"],["17325","GUERRA IMPLEMENTOS RODOVIARIOS - FILIAL SP"],["25922","GUERRA | GREENVALE"],["27614","GUILHERME LUIS DA SILVA"],["3549","GULOG TRANSPORTES"],["26793","GUSTAVO BENTO"],["25552","GUSTAVO JOSE PERISSATO GRAD"],["26998","GUSTAVO RODRIGUES SGANDERLA"],["28533","GUSTAVO STANHAUS"],["26274","GUTERRES COMERCIO DE COMBUSTIVEIS"],["17589","GV ARMAZENS GERAIS"],["17659","GV TRANSPORTES"],["572","GVA LOGISTICA"],["8853","GVD FRUTAS"],["17666","GVM LOGISTICA"],["5533","H & H TRANSPORTES"],["7430","H C L"],["25165","HAMISTER TRANSPORTES"],["25254","HB AGROSOLUCOES"],["9134","HB TRANSPORTE"],["13274","HB TRANSPORTE - FROTA LEVE"],["25221","HB TRANSPORTE - TERCEIROS"],["3534","HB TRANSPORTES E LOGISTICA"],["26972","HBA TRANSPORTES"],["17579","HELSE DISTRIBUIDORA"],["4781","HELTE"],["3910","HENRIQUE STEFANI AGREGADOS"],["3616","HENRIQUE STEFANI TRANSPORTE"],["3744","HENRIQUE STEFANI TRANSPORTE - FROTA LEVE"],["27484","HERA SUL"],["27334","HEXALOG"],["26960","HG TRANSPORTES"],["8711","HIPERPISOS"],["27040","HM7 OPERADOR LOGISTICO"],["24702","HM TRANSPORTES, LOGISTICA E LOCACOES"],["27112","HN TRANSPORTES"],["3038","HOLDI TRANSPORTES"],["8871","HORIZON TRANSPORTES"],["13388","HORIZONTE J. R. LOGISTICA E TRANSPORTES"],["24704","HORTIFRUTI GRIPI II"],["8619","HP AEROAGRICOLA"],["8457","HPL LOGISTICA E TRANSPORTES"],["6330","HRO TRANSPORTES"],["27057","HS SERVICOS DE TRANSPORTE"],["26081","HX TRANSPORTES"],["27277","I A BATISTA"],["420","I. RIEDI - ASSIS CHATEAUBRIAND"],["446","I. RIEDI - BOA ESPERANCA"],["439","I. RIEDI - BRAGANEY"],["425","I. RIEDI - BRAGANTINA"],["435","I. RIEDI - C.I.S DE TOLEDO"],["443","I. RIEDI - CAMPO MOURAO"],["427","I. RIEDI - CASCAVEL"],["438","I. RIEDI - CEU AZUL"],["2709","I. RIEDI - CEU AZUL 2"],["2708","I. RIEDI - CHAPADAO"],["437","I. RIEDI - CORBELIA"],["2711","I. RIEDI - CORBELIA 2"],["2714","I. RIEDI - DOIS VIZINHOS"],["424","I. RIEDI - ENCANTADO"],["444","I. RIEDI - ENGENHEIRO BELTRAO"],["429","I. RIEDI - ESPIGAO AZUL"],["442","I. RIEDI - FENIX"],["421","I. RIEDI - GUAIRA"],["2713","I. RIEDI - GUARANIACU"],["436","I. RIEDI - IBEMA"],["423","I. RIEDI - IRACEMA"],["2712","I. RIEDI - ITAIPULANDIA"],["441","I. RIEDI - IVAIPORA"],["2704","I. RIEDI - JARDIM CANADA"],["447","I. RIEDI - MAMBORE"],["422","I. RIEDI - MARACAJU"],["426","I. RIEDI - MARIPA"],["2710","I. RIEDI - MEDIANEIRA"],["431","I. RIEDI - MUNDO NOVO-MS"],["416","I. RIEDI - NOVA SANTA ROSA"],["414","I. RIEDI - PALOTINA"],["418","I. RIEDI - PEROLA"],["445","I. RIEDI - PITANGA"],["2707","I. RIEDI - QUEDAS DO IGUACU"],["440","I. RIEDI - RONCADOR"],["8507","I. RIEDI - SALETTE"],["2698","I. RIEDI - SANTA HELENA"],["428","I. RIEDI - SANTA RITA"],["2701","I. RIEDI - SANTA TEREZINHA DE ITAIPU"],["419","I. RIEDI - SAO LUIZ"],["2706","I. RIEDI - SAO MIGUEL DO IGUACU"],["430","I. RIEDI - SAO PEDRO DO IGUACU"],["2699","I. RIEDI - SAO PEDRO DO IGUACU 2"],["434","I. RIEDI - SEDE ADMINISTRATIVA"],["432","I. RIEDI - SEDE ALVORADA"],["415","I. RIEDI - TERRA ROXA"],["417","I. RIEDI - TOLEDO"],["2705","I. RIEDI - TOLEDO 2"],["2697","I. RIEDI - TUPASSI"],["28331","I.SIRTOLI & CIA"],["27341","ICE CARGO"],["3742","ID CARGO"],["26876","IDAZA DISTRIBUIDORA DE PETROLEO"],["26889","IDAZA DISTRIBUIDORA DE PETROLEO - FILIAL ARAUCARIA"],["26890","IDAZA DISTRIBUIDORA DE PETROLEO - FILIAL CUIABA"],["26891","IDAZA DISTRIBUIDORA DE PETROLEO - FILIAL SINOP"],["27681","IGOR FONSECA DA SILVA"],["9318","IJS COMERCIO"],["17788","ILOG TRANSPORTES"],["17899","IMAL TRANSPORTES"],["5702","IMPACTO TRANSPORTES"],["24798","IMPACTO TRANSPORTES - DAF"],["24510","IMPLANTEC TRANSPORTES"],["17524","IMPLEMENTOS RODOVIARIOS M3"],["4607","INCOFIMA"],["13296","INDOOR COMPONENTES"],["12432","INDUSTRIA DE DOBRADEIRAS FACHINI"],["27991","INFLEX"],["17604","INGA TRANSPORTES"],["26569","INOVA EQUIPAMENTOS"],["8435","INOVA SOLUCOES LOGISTICAS"],["8407","INOVA TRANSPORTE - FROTA LEVE"],["7627","INOVA TRANSPORTES"],["9153","INPRELL INDUSTRIA"],["9289","INTER LOG TRANSPORTES"],["23327","INTERGRAOS COMERCIO E LOGISTICA DE GRAOS"],["9104","INTERPORTES CABOTAGEM"],["2480","INTESS INTERNATIONAL BUSINESS"],["26707","IPE COMERCIO DE AREIA"],["3114","IRMAOS GRAL"],["5703","IRMAOS HANNESCH"],["2971","IRMAOS VERONEIS TRANSPORTES"],["26082","ISABELLA ANDRIOLI BASSO"],["26522","ISABELLA VIEIRA DE BAIRRO"],["17378","ISDLOG TRANSPORTES E LOGISTICA"],["28801","ISSLER EXPRESS"],["26057","ITA BRASIL"],["6210","ITACOLOMI BEBIDAS"],["9286","ITALIA TRANSPORTES RODOVIARIOS"],["24857","ITALIA TRANSPORTES RODOVIARIOS - TERCEIROS"],["2935","IVO RECAP"],["17792","IVOGLO TRANSPORTES DE COMBUSTIVEIS"],["5186","J D COCENZO E CIA LTDA - BARUERI"],["5181","J D COCENZO E CIA LTDA - CONTAGEM"],["5178","J D COCENZO E CIA LTDA - JUIZ DE FORA"],["5179","J D COCENZO E CIA LTDA - MACAE"],["5184","J D COCENZO E CIA LTDA - PAULINIA"],["5183","J D COCENZO E CIA LTDA - RIBEIRAO PRETO"],["5182","J D COCENZO E CIA LTDA - RIO DE JANEIRO"],["5185","J D COCENZO E CIA LTDA - SAO JOSE DOS CAMPOS"],["5180","J D COCENZO E CIA LTDA - SERRA"],["5177","J D COCENZO E CIA LTDA - TIMOTEO"],["3899","J D TRANSPORTES"],["3180","J DORING"],["17640","J H C TRANSPORTES"],["1352","J LIMA TRANSPORTES"],["3252","J LIMA TRANSPORTES - MATRIZ"],["2352","J M TRANSPORTES"],["27521","J O TRANSPORTES"],["3129","J PIRES E CIA"],["5372","J SILVEIRA TRANSPORTES"],["24413","J. MARIOT TRANSPORTES"],["25794","J. N. TRANSPORTES"],["3771","J.G TRANSPORTES"],["26907","J.J. SUL TRANSPORTES"],["3893","J.R COMPANY FROTA LEVE"],["3673","J.R. COMPANY"],["26136","J.R.F. TRANSPORTES RODOVIARIOS"],["4645","J.V.CAMANHO"],["27801","JA LOGISTICA"],["23633","JACIR ALEXANDRE SELZLER STURMER JUNIOR"],["1495","JADIMO TRANSPORTES"],["5100","JALLES MACHADO S.A. - FROTA LEVE"],["5099","JALLES MACHADO S.A. - FROTA PESADA"],["27823","JALOTO TRANSPORTES"],["27089","JANDAPACK EMBALAGENS"],["4851","JAS INSTALACOES ELETRICAS"],["5466","JAUSER DO BRASIL"],["26282","JB BACHEGA TRANSPORTES"],["24888","JB TRANSPORTES"],["25163","JB TRANSPORTES AGREGADOS"],["28006","JBS - FILIAL CUIABA/MT"],["28007","JBS - FILIAL DOURADOS/MS"],["28008","JBS - FILIAL GOIANIA/GO"],["27832","JBS - FILIAL ITAJAI/SC | CADASTRO CENTRAL"],["28005","JBS - FILIAL LINS/SP"],["13194","JBV TRANSPORTES"],["12376","JBV TRANSPORTES RODOVIARIOS"],["27618","JC ASSESSORIA E TRANSPORTES"],["4805","JC FERNANDES"],["27048","JC GRUBER TRANSPORTES"],["26795","JC TRANSPORTES"],["25176","JC TRANSPORTES - MT"],["27643","JE PEREIRA TRANSPORTES"],["8632","JEREMIAS TRANSPORTE"],["4826","JFS SERVICOS DE GUINCHO"],["4351","JG LOGISTICA"],["27673","JILK TRANSPORTES"],["5442","JJ DIAS TRANSPORTES"],["26700","JJ TRANSPORTES"],["26137","JKJ TRANSPORTES"],["27919","JL SERVICOS E COMERCIO"],["28019","JL TRANSPORTES"],["27096","JM LOG"],["17903","JM TRANSPORTES"],["28184","JMR TRANSPORTES"],["25145","JMT TRANSPORTE"],["27444","JOAO & FELIPE TRANSPORTES - (ABASTECIMENTO)"],["27423","JOAO & FELIPE TRANSPORTES - (PEDAGIO)"],["9268","JOELMA NUNES MACHADO"],["22552","JOM - JOSE OSCAR MARTINS"],["4652","JOMED TRANSPORTES"],["27210","JOMINI LOGISTICA"],["17845","JONATHAN MURILO HONORIO SILVA"],["17357","JOTAGU TRANSPORTES"],["28027","JOTAGU TRANSPORTES - (PEDAGIO)"],["28403","JP TRANSPORTES"],["28121","JPS - SHOPPING DO PALMITO"],["27075","JR2 TRANSPORTES"],["26003","JR EXPRESS"],["7366","JR TRANSPORTES"],["4349","JRF TRANSPORTES"],["27945","JRIVA"],["27619","JRM SOLUCOES - RAMIRO GUERRA MARTINI"],["8943","JRP TRANSPORTES"],["2481","JS AGRICULTURA FAMILIAR - TK"],["12913","JS LOGISTICA"],["17892","JS TRANSPORTES"],["25869","JULIANA TRANSPORTES"],["2421","JULIANO FERNANDO DA ROSA"],["4952","JULIO TRANSPORTES"],["26031","JULITAGO BIOENERGIA"],["13506","JUND TRANSPORTES"],["3274","JUPARANA"],["28133","K502 LOGISTICA"],["3344","K NAPOLI TRANSPORTE E LOGISTICA"],["2931","K V TRANSPORTES RODOVIARIOS"],["8554","K Z CONSTRUCAO E TRANSPORTES"],["12958","K-THA TRANSPORTES PESADOS"],["8911","K.G.P. CONSTRUTORA"],["2501","KAIKIP TRANSPORTES"],["3096","KAMMER DISTRIBUIDORA DE HORTIFRUTI"],["24703","KANLOG OPERACOES LOGISTICAS"],["1459","KARI TRANSPORTES"],["18740","KARTER LUBRIFICANTES"],["23555","KEMLOG"],["27190","KENNETH MENDES OLIVEIRA RIOS"],["13382","KERO DOCE DISTRIBUIDORA DE ALIMENTOS"],["25639","KGEPEL PAPEIS"],["2389","KIELING MULTIMODAL"],["24541","KIKO AUTO ELETRICA E ACESSORIOS"],["114","KIRSTEN TRANSPORTES"],["3015","KIZECA LOGISTICA E TRANSPORTE"],["28145","KLAIN ALIMENTOS"],["26207","KM EXPRESS"],["26545","KNEBEL TRANSPORTES"],["5443","KODEX LOGISTICA"],["26281","KONSTANT TRANSPORTES"],["1069","KOWAL ENG. AMBIENTAL"],["17590","KRAFT LOGISTICA"],["7370","KRAHL TRANSPORTES"],["25162","KRM TRANSPORTES"],["1380","KSBIG HORTIFRUTI"],["8978","KW TRANSPORTES"],["24050","KY-DALLA SUPERMERCADO"],["12880","L & C TRANSPORTES DE CARGAS"],["5069","L B LOG TRANSPORTES LTDA"],["7543","L B T TRANSPORTES"],["8807","L J COMERCIAL DE ALIMENTOS"],["5321","L K C TRANSPORTES"],["28323","L M BETT TRANSPORTES"],["25054","L&W TRANSPORTES"],["27639","L. A. DALLA CORT TRANSPORTES"],["3521","L. SCHUSSLER & CIA LTDA - FILIAL"],["3585","L. SCHUSSLER & CIA LTDA - MATRIZ"],["13543","L.C.CARRA & CIA"],["28163","L.R TRANSPORTES"],["2905","LA SERRA TRANSPORTADORA"],["1192","LAAFER SUINOS"],["6218","LACTUS REPRESENTACOES"],["24943","LAGARES TRANSPORTES"],["25131","LAGE LOG TRANSPORTES"],["27411","LALO RESIDUOS"],["28489","LALOG"],["18226","LAMARI TRANSPORTES"],["27392","LANALI"],["27461","LANALI AMBIENTAL"],["25253","LANCHOTE TRANSPORTES"],["17820","LANFI TRANSPORTES"],["24763","LARIFO TRANSPORTES"],["26463","LARIFO TRANSPORTES - FILIAL UBERLANDIA"],["7665","LARSSEN MADEIRAS TRATADAS LTDA"],["21516","LATICINIOS CAROLINA"],["3107","LATICINIOS PEREIRA"],["22171","LATICINIOS PEREIRA - FROTA LEVE"],["12418","LAX LOG"],["3862","LB BIGHETTI TRANSPORTES"],["5651","LB TRANSPORTES"],["27638","LBBJ"],["24693","LBM"],["2385","LC TRANSPORTES"],["8783","LC TRANSPORTES RODOVIARIOS"],["4608","LDM TERCEIROS"],["4606","LDM TRANSPORTES"],["28473","LE GRAND EVENTOS"],["8603","LEAL TRANSPORTES"],["23457","LEDIFRAN LOGISTICA"],["26166","LEMAR"],["26247","LENARGE TRANSPORTES - FILIAL NOVA LIMA"],["26285","LENARGE TRANSPORTES - FILIAL RJ"],["26246","LENARGE TRANSPORTES - FILIAL SANTA LUZIA"],["26251","LENARGE TRANSPORTES - FILIAL SAO JOAQUIM"],["17498","LENARGE TRANSPORTES E SERVICOS"],["17871","LEO'S TUR"],["26523","LEONARDO KIRSTEN"],["26029","LF TRANSPORTES"],["3724","LFP COSTA TRANPORTES E LOGISTICA"],["4344","LFP LOGISTICA"],["3843","LG TRANSPORTES"],["8909","LGA TRANSPORTES E LOGISTICA GRALHA AZUL DO BRASIL LTDA - TESTE"],["25164","LGP TRANSPORTES"],["27024","LHC DO BRASIL"],["25567","LIBARDO TRANSPORTES E DISTRIBUICAO"],["7359","LIGEIRINHO TRANSPORTES"],["28017","LILIAM RODRIGUES MARTINS DE OLIVEIRA"],["17771","LIMA TRANSPORTE - FILIAL MANAUS"],["17770","LIMA TRANSPORTE - FILIAL TERESINA"],["17777","LIMA TRANSPORTES - FILIAL APARECIDA DE GOIANIA"],["17773","LIMA TRANSPORTES - FILIAL CABEDELO"],["17776","LIMA TRANSPORTES - FILIAL CANDEIAS"],["17772","LIMA TRANSPORTES - FILIAL GUAMARE"],["17774","LIMA TRANSPORTES - FILIAL JARAGUA"],["17779","LIMA TRANSPORTES - FILIAL MARABA"],["17778","LIMA TRANSPORTES - FILIAL MARITUBA"],["17750","LIMA TRANSPORTES - FILIAL PERNAMBUCO"],["17769","LIMA TRANSPORTES - FILIAL SAO LUIS"],["17713","LIMA TRANSPORTES MATRIZ"],["4770","LIMPA LTDA"],["17715","LIMPIDOZ PRESTADORA DE SERVICOS"],["26869","LIMPSERVICE"],["3838","LINE"],["8784","LLB COMERCIO IMPORTACAO EXPORTACAO E TRANSPORTES"],["24748","LLC TRANSPORTES"],["24599","LM CONSTRUCOES"],["12900","LOBO TRANSPORTES"],["25410","LOC E LOG TRANSPORTES"],["4869","LOCAL SOLUTION"],["19285","LOCALIZA"],["24257","LOCAR TRANSPORTE DE BOVINOS"],["27109","LOG2X"],["26000","LOG GRU TRANSPORTES & LOGISTICA"],["24253","LOG JUNIOR TRANSPORTES"],["8459","LOG LARSSEN"],["27545","LOG MAIS"],["27694","LOG STOPASSOLLI"],["26729","LOGBEM LOGISTICA"],["28275","LOGBOX TRANSPORTES"],["4605","LOGISAN TRANSPORTES"],["27294","LOGISTICA E TRANSPORTES JS"],["24528","LOGNA TRANSPORTE E LOGISTICA"],["24547","LOGOSUL TRANSPORTES RODOVIARIOS"],["3121","LOJAS QUERO-QUERO CD2"],["2973","LOJAS QUERO-QUERO CD5"],["3095","LOJAS QUERO-QUERO CD6"],["7625","LONA AZUL TRANSPORTES LTDA"],["17568","LONTANO TRANSPORTES"],["26151","LONTANO TRANSPORTES - ARAQUARI"],["24064","LONTANO TRANSPORTES - FILIAL COLINAS DO TOCANTINS"],["21997","LONTANO TRANSPORTES - FILIAL GRAJAU"],["17754","LONTANO TRANSPORTES - FILIAL PARANAGUA"],["17681","LONTANO TRANSPORTES - FILIAL RIO VERDE"],["17573","LONTANO TRANSPORTES - FILIAL RONDONOPOLIS"],["25671","LONTANO TRANSPORTES - FILIAL RS"],["25560","LONTANO TRANSPORTES - FILIAL SARANDI"],["17591","LONTANO TRANSPORTES - FILIAL SINOP"],["25293","LONTANO TRANSPORTES - FILIAL SP"],["21711","LONTANO TRANSPORTES - FILIAL UBERLANDIA"],["13380","LOPES & SPITZNAGEL COMERCIO DE ALIMENTOS"],["21988","LOPES FILIAL PELOTAS"],["28490","LOPESUL TRANSPORTES"],["26595","LOREM KEROLAYNE DA SILVA BEZERRA"],["25086","LORENTRANS TRANSPORTES"],["12909","LOTH TRANSPORTES"],["3950","LOTTUS TRANSPORTES"],["24963","LOTUS TRANSPORTES LOGISTICA"],["20313","LOURENCO TRANSPORTE E COMERCIO"],["28610","LOWELL"],["25950","LSL TRANSPORTES"],["27139","LSL TRANSPORTES DA AMAZONIA - 4W"],["27498","LSL TRANSPORTES DA AMAZONIA - BHZ"],["27495","LSL TRANSPORTES DA AMAZONIA - CBA"],["27496","LSL TRANSPORTES DA AMAZONIA - REC"],["27497","LSL TRANSPORTES DA AMAZONIA - SIF"],["26116","LSS TRANSPORTES"],["24964","LTL EXPRESS"],["17981","LTSL ENCOMENDAS URGENTES"],["26225","LTSL ENCOMENDAS URGENTES - FILIAL"],["28361","LUANA VITORIA DE SOUZA"],["27113","LUANNA DALAGRANA GOMES"],["25674","LUCAS LOGISTICA"],["25172","LUDEGERO COMERCIO DE FRUTAS"],["27408","LUDIANNA TRANSPORTES"],["5481","LUDOVICO J. TOZZO FILIAL"],["5469","LUDOVICO J. TOZZO MATRIZ"],["5480","LUDOVICO J. TOZZO MOINHO"],["24724","LUIZ ANTONIO BALDO"],["18815","LUIZ CATELAN"],["17628","LUIZ RAUL GONZAGA BARBOSA JUNIOR"],["24935","LUMACEL LOGISTICA E REPRESENTACAO"],["27687","LUMAR"],["27135","LUXAFIT TRANSPORTES"],["24905","LVA TRANSPORTES - (ABASTECIMENTO)"],["27073","LVA TRANSPORTES - DAF"],["26597","LZN - AGREGADOS"],["24583","LZN LOGISTICA"],["24823","LZN LOGISTICA - FROTA LEVE"],["18989","M D SOUZA - AGREGADOS"],["5552","M D SOUZA INTERMEDIACOES DE NEGOCIOS"],["21525","M HERMES & CIA"],["17828","M S A TRANSPORTES"],["27457","M&J SERVICOS"],["27464","M. COLARITES CARVALHO"],["5172","M. D. OLEOS E SERVICOS"],["25201","M. Y. PORDEUS TRANSPORTES DE CARGAS - FILIAL BA"],["25200","M. Y. PORDEUS TRANSPORTES DE CARGAS - FILIAL PE"],["24787","M. Y. PORDEUS TRANSPORTES DE CARGAS - FILIAL RN"],["24742","M. Y. PORDEUS TRANSPORTES DE CARGAS - MATRIZ"],["25251","M.TIRAPU TRANSPORTE E LOGISTICA"],["28417","MAC COMERCIO DE OXIGENIO"],["8915","MAC EXPRESS"],["12387","MAC TRANSPORTES"],["27189","MACHADO DE CASTRO TRANSPORTES"],["25972","MACHADO TRANSPORTES RODOVIARIOS"],["12908","MACK TRANSPORTES"],["5202","MACLOG CEREAIS"],["26192","MACPONTA CAMINHOES - BOITUVA"],["26195","MACPONTA CAMINHOES - MARIALVA"],["26191","MACPONTA CAMINHOES - PONTA GROSSA"],["26193","MACPONTA CAMINHOES - SUMARE"],["8501","MADALOZZO"],["19822","MAF LOCACAO COMERCIO E TRANSPORTES"],["26233","MAGALHAES CONCRETO"],["8512","MAGMA TRANSPORTES"],["27099","MAI TRANSPORTES"],["27491","MAIS SOLUCOES LOGISTICA"],["26905","MAIS TRACK"],["28825","MAJOR GUINCHOS"],["24022","MALIBU TRANSPORTES"],["27015","MANA TRANSPORTE E COMUNICACAO"],["8964","MANDACARI TRANPORTES"],["5470","MANDIRA TRANSPORTES"],["27715","MANETONI"],["1086","MANLOG TRANSPORTES"],["3388","MAP TRANSPORTE"],["26323","MAPE TRANSPORTES"],["28527","MARA'S REPRESENTACOES"],["13187","MARANATA LOGISTICA"],["26021","MARCELO BUS"],["27026","MARCIO HENRIQUE DA SILVA TRANSPORTES"],["6224","MARCOS JOSE JESUS CORRETOR"],["26077","MARENSA LOG"],["26574","MARGIL TRANSPORTES"],["27087","MARIA & MARIA ADMINISTRACAO E CONSULTORIA"],["25975","MARIA CLARA TRANSPORTES"],["28325","MARIA EDUARDA DA LUZ ELIAS ALVES"],["26127","MARILIA NUTRI"],["20112","MARINGA TRANSPORTES"],["2872","MARIO LUIZ SEEFELD FILHO"],["27724","MARPE DISTRIBUIDORA"],["4575","MARRETA TRANSPORTES"],["24600","MARTELLI TRANSPORTES"],["28002","MARTIN BROWER"],["28472","MARTIN BROWER - CABO DE SANTO AGOSTINHO/PE"],["28513","MARTIN BROWER - CURITIBA/PR"],["28022","MARTIN BROWER - GUARULHOS/SP"],["28213","MARTIN BROWER - JACAREI/SP"],["28512","MARTIN BROWER - OSASCO/SP"],["28209","MARTIN BROWER - RIO DE JANEIRO"],["25282","MARTINS & CARVALHO - TRANSPORTES"],["26794","MASCARO TRANSPORTES"],["3729","MASCARO TRANSPORTES - (INATIVO)"],["7415","MASSAS D'ITALIA"],["12414","MASSERLOG"],["5628","MATEUS ROBERTO NOTTAR"],["26396","MATHEUS GUINCHOS E TRANSPORTES"],["12863","MATHEUS MAGRO"],["24761","MATO GROSSO TRANSPORTES"],["27726","MATTES TURISMO"],["8567","MATTOS LOGISTICA E TRANSPORTE"],["26660","MAURI LUIZ BAGGIO"],["27273","MAURICIO METZLER GOMES"],["8608","MAXIPOWER"],["3014","MAXLOG TRANSPORTES"],["5412","MAXLOG TRANSPORTES - TERCEIROS"],["26198","MAXX TRANSPORTES"],["27077","MAYCON DOUGLAS GIACOMOSSI TRANSPORTES"],["27409","MAZA PRODUTOS"],["27479","MBC TRANSPORTES"],["26362","MBM TRANSPORTES"],["26525","MC TRANSPORTES E LOGISTICA"],["3905","MDA ALIMENTOS"],["21708","MDA ALIMENTOS - CACHOEIRINHA"],["28271","MDA ALIMENTOS - FABRICA 01"],["21696","MDA ALIMENTOS - FABRICA 02"],["4744","MDA ALIMENTOS - FILIAL"],["21697","MDA ALIMENTOS - LAVADOR"],["28272","MDA ALIMENTOS - LAVOURA"],["26516","MDX TRANSPORTES"],["18979","MECANICA ESTRADAO"],["27605","MED TRANSPORTES - TERCEIROS"],["26324","MED TRANSPORTES RODOVIARIOS"],["7609","MEDICLEAN"],["26882","MEDLIVE"],["6329","MEGA CARRETAS"],["1349","MEGA TRANSPORTES"],["25980","MEGA TRANSPORTES E LOCACAO"],["26499","MEGA TRANSPORTES MULTIMODAL"],["25023","MEIO OESTE TRANSPORTES"],["27367","MELLO TRANSPORTES"],["18003","MELO TRANSPORTE E LOGISTICA"],["3363","MENDES & KOCH"],["3243","MENDES & KOCH - FILIAL"],["7331","MENDES TRANSPORTES"],["13041","MENDES TRANSPORTES - TO"],["17790","MENEZES LOGISTICA E TRANSPORTES"],["8403","MENFIS - NORISKAM"],["8404","MENFIS - TRANSKING"],["5722","MENFIS TRANSPORTES"],["4512","MENIN TRANSPORTES"],["9053","MENON"],["24049","MERCADO DALLABRIDA"],["27082","MERCADO VALMINI"],["3254","MERCANTIL PONTO CERTO"],["2384","META LIMPEZA"],["27719","METABRAZ TRANSPORTES"],["5568","METALURGICA VASPA"],["2406","MF METAIS"],["17391","MFC TRANSPORTES"],["27695","MFM SOLUCOES"],["17733","MG LOG"],["5153","MGLOG"],["28728","MGW TRANSPORTES"],["2703","MH REIS TRANSPORTES"],["26610","MICHELLY SABRINA KULPA"],["26245","MID TRANSPORTES"],["26943","MINEMAR TRANSPORTES"],["27010","MINERAR - MINERACAO E TRANSPORTES"],["25303","MINERAR - MINERACAO E TRANSPORTES - MATRIZ"],["28088","MIZAR TRANSPORTES"],["3653","MJL BLESS LOGISTICA"],["5203","MK QUIMICA DO BRASIL LTDA"],["8840","MKRAFT COMERCIO DE METAIS"],["4509","MLR"],["27224","MM LOGISTICA E TRANSPORTES"],["5097","MM MAGRO"],["4778","MMC TRANSPORTES"],["6793","MMJ TRANSPORTES E LOGISTICA"],["27723","MOBI COMBUSTIVEIS"],["26639","MOBI LOCACOES LOGISTICA E SERVICOS"],["8946","MODELO SERVICOS DE ROCAGEM"],["5374","MOG TRANSPORTES"],["5602","MOGILOG LOGISTICA E TRANSPORTES"],["4426","MOGITRANS TRANSPORTES"],["27454","MOINHO CONSOLATA"],["12898","MOINHO ESPETOS"],["26354","MONFREDINI - AGREGADO ALEX LEDESBA LOPES"],["26359","MONFREDINI - AGREGADO FLAVIO HENRIQUE PALHARES"],["26361","MONFREDINI - AGREGADO JOAO PAULO OLIVEIRA SILVA"],["8539","MONFREDINI TRANSPORTES"],["3314","MONICA NUNES RODRIGUES"],["17377","MONTANARO TRANSPORTES"],["24792","MONTEIRO TRANSPORTES"],["26138","MONTINA TRANSPORTES"],["26019","MONTSERRAT RODOVIARIO"],["26402","MOOVE CONSULTORIA E LOGISTICA"],["7420","MORAES TRANSPORTES"],["3911","MORAIS ALMEIDA IMPLEMENTOS"],["2407","MOREIRA TRANSPORTES - (INATIVO)"],["25281","MORGAN LOGISTICA INTERNACIONAL"],["27301","MOSCATO"],["3268","MOVAL F LEVE"],["3267","MOVAL F PESADA"],["1111","MOVEMASTER"],["25271","MOVIMENTA BRASIL TRANSPORTE E LOGISTICA"],["26603","MOYCANA TRANSPORTE E LOGISTICA"],["27066","MR TRANSPORTES"],["19363","MSP TRANSPORTES"],["25115","MT TRANSPORTES VEICULOS"],["6798","MTG - MONTAGEM DE TUBULACOES DE GASES"],["17836","MTR CARGO RODOAEREAS"],["20382","MTSUL CONSTRUCOES"],["938","MTX DISTRIBUIDORA"],["27550","MULHERES HABILITADAS - LAPA"],["5286","MULLER GUINCHOS"],["27952","MULT MODAL TRANSPORTES"],["28367","MULT SERVICE MONTES CLAROS"],["28368","MULTI SERVICE MOSSORO"],["2733","MULTINACIONAL TRANSPORTES"],["4876","MULTTI SERVICOS"],["12416","MUTUM TRANSPORTES"],["27641","MV TRANSPORTES"],["27645","MV TRANSPORTES - AGREGADOS"],["26411","MVS TRANSPORTES E LOGISTICA"],["27682","MW MANUTENCOES"],["26671","MWM TRANSPORTES"],["27225","N&C TREVISOL"],["25285","N&LOG TRANSPORTES E LOGISTICA"],["27499","N.B.TRANSPORTES"],["3947","NAC RIO PRETO"],["1193","NACIONAL LUBRIFICANTES"],["3177","NADCAR TRANSPORTES"],["13338","NAIRA COLLIONI RIBEIRO"],["5078","NANTES TRANSPORTES"],["25788","NASP TRANSPORTES"],["9007","NAT CEREAIS E ALIMENTOS"],["3219","NATTLOG"],["26661","NAYARA FERNANDES DE SALLES"],["26740","NELCAR TRANSPORTES RODOVIARIOS"],["17331","NENAO TRANSPORTES"],["14809","NEUBINHO TRANSPORTES"],["12476","NEW CAR AUTO CENTER"],["5425","NEW TRUCK MECANICA E FUNILARIA LTDA"],["6785","NEWTRANS TRANSPORTES"],["25568","NEXT TRANSPORTES E LOGISTICA"],["27388","NG TRANSPORTES"],["25140","NGB TRANSPORTES"],["27656","NICHELE & NICHELE TRANSPORTES"],["13454","NIEHUES & VIER"],["23261","NIKO FRUTAS E DOCES"],["27079","NINJA TRANSPORTES"],["3189","NIOBE FLORESTAL S.A"],["8431","NIVIA DOCES TRANSPORTES"],["25385","NIVIA DOCES TRANSPORTES - FILIAL RS"],["28475","NJ TRANSPORTES"],["27714","NO PONTO SUPERMERCADO"],["2963","NOOS TRANSPORTES"],["5438","NORA & BARRETO TRANSPORTES E LOGISTICA"],["24735","NORDESTE COM. E IND."],["28248","NORDESTE FRUTAS"],["5606","NORDESTE TRANSPORTES"],["5219","NOSSA CARGA TRANSPORTES LTDA"],["25030","NOTOS TRANSPORTE E LOGISTICA"],["3640","NOVA AGRO TRANSPORTES"],["28084","NOVA DSTR 4 SERVICOS"],["3624","NOVA TRANSPORTE"],["25532","NOVO HORIZONTE TRANSPORTES"],["27172","NSB TRANSPORTES"],["27223","NSB TRANSPORTES - AGREGADOS"],["27233","NUTRIPLAN - MATRIZ"],["25084","NUTRISUL"],["19043","NWF TRANSPORTES E LOGISTICAS"],["26244","O.W TRANSPORTES"],["4777","OEST-FER"],["2821","OESTEVEL TRANSPORTES"],["27069","OFF TRUCK"],["25008","OGGI TRANSPORTES DE CARGAS E ARMAZENS GERAIS"],["2320","OH TRANSPORTES"],["28110","OKAN"],["26703","OM TRANSPORTES"],["18140","OMEGA TRANSPORTES"],["8842","ON PETRO DISTRIBUIDORA"],["26722","OPCAO STAND"],["23266","ORGANNE VASOS DECOR"],["27011","ORIGINE TRANSPORTES"],["24991","OSAKA TRANSPORTES"],["3234","OST PNEUS"],["27339","OTD BRASIL"],["523","OTI BRASIL"],["2337","OURIGRAOS COMERCIO DE CEREAIS"],["2336","OURITRANS"],["27406","OURO VERDE"],["28514","OVERALL TRANSPORTES E LOGISTICA"],["25493","OVOS ENAVIS"],["28208","OXE TRANSPORTES"],["28529","OZELLAME CARGAS"],["17554","OZIRIS TRANSPORTES E LOGISTICA"],["13387","P & M TRANSPORTES E COMERCIO - (ABASTECIMENTO)"],["27709","P & M TRANSPORTES E COMERCIO - (PEDAGIO)"],["17373","P A REZENDE LTDA - FILIAL COLTO MAGALHAES - TO"],["17374","P A REZENDE LTDA - FILIAL GRAJAU - MA"],["17376","P A REZENDE LTDA - FILIAL ITABERAI - GO"],["13470","P A REZENDE TRANSPORTES"],["315","P M TRANSPORTES"],["8944","P&P LOG"],["7389","P&S TRANSPORTES"],["24851","P.H TRANSPORTES E COLHEITAS"],["26279","P.R.G TRANSPORTES RODOVIARIOS"],["28521","PACTUAL TRANSPORTES"],["17518","PACTUS TRANSPORTES"],["17626","PACTUS TRANSPORTES - FILIAL SAO LUIS"],["18844","PACTUS TRANSPORTES - FILIAL VILHENA"],["8586","PADRAO TRANSPORTES"],["28075","PAI & FILHOS TRANSPORTES E REPRESENTACOES"],["4556","PALUDO PNEUS"],["9051","PANANLOG TRANSPORTES"],["7419","PANELACO"],["7542","PANTANAL TRANSPORTES E LOGISTICA"],["6801","PARIBO AGROPECUARIA"],["24927","PARRA TRANSPORTES"],["28189","PARRON TRANSPORTES"],["18914","PASINI TRANSPORTES"],["26754","PASSARO TRANSPORTES"],["26640","PATRICIA DE SOUZA FERNANDES"],["26978","PATRONO TRANSPORTES"],["26705","PATTRIA"],["5659","PAULO ANDREIS"],["12929","PAULO NUNES"],["25197","PAULO RICARDO DA SILVA SILVEIRA TRANSPORTES"],["26064","PAVISUL ENGENHARIA"],["26084","PAZ LOG"],["8867","PB LEINER BRASIL"],["3894","PCG COLONHESI"],["3945","PEDRO DISTRIBUIDORA"],["27789","PEDRO FERREIRA TRANSPORTES"],["28151","PEDRO HENRIQUE DE AVILA TONIN"],["26832","PEDRO RICHTER GRASSI"],["3134","PEDROLOG"],["5148","PEDROLOG TERCEIROS"],["4815","PEDROTTI IMPLEMENTOS"],["8841","PEGORARO TRANSPORTES PECAS E ACESSORIOS"],["5416","PEREIRA & MARCONDES REMOCOES"],["20683","PERFITUBO COMERCIAL EIRELI"],["26254","PERFYACO"],["12431","PESCADOS CASCAVEL"],["17488","PETRAN TRANSPORTES"],["26378","PG LOGISTICA"],["9288","PH3 TRANSPORTES"],["5551","PI - TRANSPORTES"],["27864","PIANARO VALENGA TRANSPORTES"],["25622","PIANETTO TRANSPORTES"],["26204","PIANOSTUR TURISMO"],["24047","PICCOLI TRANSPORTES"],["1052","PICOLO EXPRESS"],["28252","PIETRANS LOGISTICA"],["2317","PINHEIRINHO DERIVADOS"],["4501","PIRATRUCK IMPLEMENTOS"],["5075","PISCICULTURA AQUAGENETICS DO BRASIL LTDA"],["28023","PLACK LOG"],["28139","PLACK LOG - DAF"],["27039","PLASTER DISTRIBUIDORA"],["27056","PLASTYTECH"],["3368","PLEASE"],["26051","PLENATIVA TRANSPORTES"],["26493","PLENOBRAS"],["3858","POLINA"],["5490","POLIOESTE"],["18783","POLITEC ASSESSORIA E TRANSPORTES"],["25515","POLIVALENTE TRANSPORTES"],["24580","POLIVIAS - ASSIS"],["26001","POLIVIAS - ASSIS - TERCEIROS"],["24666","POLIVIAS - URUGUAIANA"],["17643","POLIVIDROS COML"],["4443","POLLI FERTILIZANTES"],["26016","POLPAS DE FRUTAS SEMPRE VIVA"],["27960","POLPAS DE FRUTAS SEMPRE VIVA - FILIAL SALVADOR/BA"],["26302","POLSIN TRANSPORTES"],["26914","PONTAL"],["13403","PONTE DE OURO TRANSPORTES"],["3173","PONTO FORTE SUPERMERCADO"],["4446","POOLMAK"],["26967","PORECATU - INDUSTRIA DE OLEOS GRAXOS"],["12417","PORTAL GLASS"],["25211","PORTE TRANSPORTES"],["28211","PORTO EXPRESS"],["8492","PORTO SEGURO"],["24738","PORTO SUL TRANSPORTES"],["28495","PORTOEX ARMAZENAGEM E TRANSPORTES"],["28032","POSTO COLPANI"],["3918","POSTO DE GAS FATIMA"],["28469","POTENCIA MOVEIS"],["1427","POZZER TRANSPORTES"],["28448","PRAJA TRANSPORTES"],["24936","PRAJAGAS COMERCIO DE GAS"],["5465","PRATAVERA TOUR"],["3250","PRATTICA LOG"],["25787","PREMIATO TRANSPORTES"],["28094","PREMIER RESGATE"],["28181","PREMIUM PESCA COMERCIO IMPORTACAO E EXPORTACAO"],["25230","PRESTES & VARGAS TRANSPORTES"],["9133","PRIME AGRO"],["27729","PRIME CONSULTORIA E LOGISTICA"],["27346","PRIME LOG"],["2356","PRIMUS"],["5130","PRIOR & PRIOR - TRANSPORTES"],["3447","PROCARGA"],["27335","PRODELOG - AGREGADOS"],["28394","PRODELOG - TERCEIROS CELIO EDUARDO MONTEIRO DO AMARAL"],["28515","PRODELOG - TERCEIROS CHIOCA TRANSPORTES"],["28516","PRODELOG - TERCEIROS TAVARES LOG"],["25651","PRODELOG TRANSPORTES"],["8549","PRODUZA - ANDIRA"],["8523","PRODUZA - AQUIDABAN"],["7584","PRODUZA - ARAPONGAS"],["7410","PRODUZA - BARRA DO JACARE"],["25428","PRODUZA - BELA VISTA DO PARAISO"],["5104","PRODUZA - CAMBE"],["5580","PRODUZA - CAMBIRA"],["25431","PRODUZA - CANDIDO MOTA"],["25425","PRODUZA - CEFEARA"],["7409","PRODUZA - CORNELIO PROCOPIO"],["7408","PRODUZA - DOUTOR CAMARGO"],["7407","PRODUZA - FAXINAL"],["25635","PRODUZA - IBAITI"],["5105","PRODUZA - IBIPORA"],["19094","PRODUZA - ITAMBE"],["7406","PRODUZA - JARDIM ALEGRE"],["7405","PRODUZA - KALORE"],["5093","PRODUZA - LONDRINA"],["19232","PRODUZA - MANDAGUACU"],["7404","PRODUZA - MANOEL RIBAS"],["8515","PRODUZA - MARINGA"],["8540","PRODUZA - MIRANTE DO PARANAPANEMA"],["25430","PRODUZA - PITANGA"],["7577","PRODUZA - PRIMEIRO DE MAIO"],["7403","PRODUZA - QUERENCIA DO NORTE"],["8541","PRODUZA - QUINTA DO SOL"],["7402","PRODUZA - SABAUDIA"],["8542","PRODUZA - SANTA MARIANA"],["19229","PRODUZA - SAO JORGE DO IVAI"],["7401","PRODUZA - SAO PEDRO DO IVAI"],["7400","PRODUZA - SERTANOPOLIS"],["8521","PRODUZA - SILO CORNELIO"],["8522","PRODUZA - SILO SERTANOPOLIS"],["7375","PRODUZA - TAMARANA"],["26063","PROFITTO"],["25894","PROJESAN - FROTA LEVE"],["25208","PROJESANLOG"],["6093","PROTEINMEAL - TEC"],["19682","PRV TRANSPORTES"],["3131","PTS TRANSPORTES E LOGISTICA"],["25401","QBOX"],["2411","QUADRANTE LOGISTICA"],["9290","QUEROCRED SOCIEDADE DE CREDITO DIRETO"],["17382","QUIMITRANS LOGISTICA & TRANSPORTES LTDA"],["24021","QUINTA DO VALE"],["27110","R2 TRANSPORTES"],["212","R C LIMA TRANSPORTES"],["8596","R C TRANSPORTES E LOGISTICA"],["8914","R LOG RIO TRANSPORTE E LOGISTICA"],["28033","R R K TRANSPORTE"],["25326","R R MUNARETTO TRANSPORTES"],["163","R&G SOLUTION"],["27126","R&R DIESEL"],["13516","R.R RODOFORCE"],["28481","RACSOLOG LOGISTICA TRANSPORTES"],["3642","RADAMES"],["17351","RADASA TRANSPORTES E LOGISTICA"],["27192","RAEDY TRANSPORTES"],["3341","RAFAEL ZARPELON TRANSPORTES"],["25298","RAJA LOG TRANSPORTES"],["27470","RAMPAZZO TRANSPORTES"],["25820","RANA EXPRESS TRANSPORTES"],["27247","RANGEL TRANSPORTES"],["13535","RAPIDAO BAHIA"],["27269","RAPIDO GARIBALDI"],["7586","RAPIDO IGREJINHA"],["26080","RB ENGENHARIA"],["8879","RB TRANSPORTES"],["13551","RBL TRANSPORTES RODOVIARIOS"],["2410","RC - RODOVIARIO CONFIANCA"],["27265","RC LOGISTICA"],["27668","RC PARTS"],["13385","RCA - TRANSPORTES"],["9130","RD TRANSPORTE"],["26059","RDJ TRANSPORTES E LOGISTICA"],["17672","RDM TRANSPORTES E LOGISTICA"],["17702","RDM TRANSPORTES E LOGISTICA - FROTA LEVE"],["19432","RE9LOG TRANSPORTES, LOGISTICA E CONSULTORIA"],["4962","REAL COMERCIO"],["3912","RECARG LOGISTICA"],["26484","RECK LOG"],["3149","RED BOX TRANSPORTES"],["8870","REDE NACIONAL PACK"],["7541","REDE VIVO SUPERMERCADOS"],["25368","REDE Z+Z TRANSPORTADORA"],["27946","REFERENCIA RENT A CAR"],["8666","REFORMADORA UNICAP ES"],["25350","REGIS TRANSPORTES"],["28823","REMAF"],["26836","REMAX PNEUS"],["13236","RENOVADORA DE PNEUS HOFF S.A."],["18227","RENOVADORA DE PNEUS HOFF S.A. - PORTAO"],["2816","RENOVARE TRANSPORTES"],["13434","REQUIPEL COMERCIAL DE EQUIPAMENTOS"],["22947","RESGATE VERDAO TRANSPORTE E AUTO SOCORRO"],["24032","RESILOG"],["26510","RETACARGO"],["20192","RETIFICA DE MOTORES GLOBAL"],["1353","RETIFICA RETICRUZ"],["24020","RETORNO LEGAL TRANSPORTES E LOGISTICA"],["8945","REVOLUCAO TRANSPORTES"],["8618","RFANT ZAC"],["27414","RG7 TRANSPORTES"],["27762","RG LOG"],["9034","RIO AZUL TRANSPORTE E LOGISTICA"],["26932","RIO BONITO LOGISTICA"],["18952","RIO DO SUL SERVICO E TRANSPORTE"],["23038","RIO DO SUL SERVICO E TRANSPORTE - FILIAL GUAIBA (QUIMICOS)"],["1143","RIO PARDO TRANSPORTES"],["12375","RIT - RAPIDO IPORA TRANSPORTES"],["17509","RITMO EXPRESS"],["7588","RIVEX TRANSPORTES"],["26747","RJ LOG LOGISTICA"],["8934","RJ REFORMADORA DE PESADOS"],["3720","RKG SERVICOS"],["27381","RKO ALIMENTOS"],["8433","RL TRANSPORTES"],["28098","RLI PERONI TRANSPORTES"],["25449","RMK TRANSPORTES E LOGISTICA"],["28353","RMT TRANSPORTES"],["4948","RNV TRANSPORTES"],["17629","ROBERT SOUSA DE OLIVEIRA"],["18816","ROBSON CATELAN"],["8625","ROCCO TRANSPORTES"],["27819","ROCHA ENGENHARIA DE RODOVIAS"],["17330","ROD TRANSPORTES"],["24588","ROD TRANSPORTES - FILIAL CE"],["20117","ROD TRANSPORTES - FILIAL LIMEIRA"],["24710","ROD TRANSPORTES - FILIAL PA"],["17996","ROD TRANSPORTES - PERNAMBUCO"],["26673","RODA BRASIL"],["25311","RODANJO"],["24790","RODAX TRANSPORTES E NEGOCIOS"],["4481","RODELOG TRANSPORTES"],["3959","RODO AMJ - F. LEVE"],["3892","RODO AMJ TRANSPORTES"],["8622","RODO CALVI"],["3509","RODO ESTRELA"],["27285","RODO ESTRELA - FILIAL PIRACICABA"],["2315","RODO MASTER"],["17561","RODO PC TRANSPORTES EXPRESS"],["12465","RODO PRANCHAS"],["25006","RODO S TRANSPORTES"],["26658","RODO WALL"],["25928","RODO WAVES TRANSPORTES RODOVIARIOS"],["13316","RODOAGRO TRANSPORTES"],["26017","RODOAN LOGISTICA E TRANSPORTES"],["5698","RODOARIES TRANSPORTES DE CARGAS"],["3900","RODOBOLL TRANSPORTES"],["3972","RODOBOLL TRANSPORTES DESATIVADO"],["4523","RODOBROTTO TRANSPORTES"],["7626","RODOCARGAS LOGISTICA E TRANSPORTES"],["27134","RODOCINCO TRANSPORTES"],["25347","RODOFAG IMPLEMENTOS RODOVIARIOS"],["12981","RODOFOUR TRANSPORTES"],["4361","RODOFROTA TRANSPORTES"],["26139","RODOGHEL TRANSPORTES"],["4487","RODOGREEN IMPLEMENTOS"],["28528","RODOGYN TRANSPORTE"],["1443","RODOJIMA"],["8809","RODOJUNIOR"],["3305","RODOJUSTI TRANSPORTES"],["25411","RODOLEVE TRANSPORTES"],["3763","RODOLOG LOGISTICA"],["4639","RODOLOG TRANSPORTES - (ABASTECIMENTO)"],["27911","RODOLOG TRANSPORTES - (PEDAGIO)"],["17565","RODOMAIOR TRANSPORTES"],["17623","RODOMAIOR TRANSPORTES - FILIAL ARACATUBA"],["17624","RODOMAIOR TRANSPORTES - FILIAL CACHOEIRA DO SUL"],["17622","RODOMAIOR TRANSPORTES - FILIAL CASTRO"],["17625","RODOMAIOR TRANSPORTES - FILIAL ITAITUBA"],["17616","RODOMAIOR TRANSPORTES - FILIAL JATAI"],["25288","RODOMAIOR TRANSPORTES - FILIAL PR"],["17615","RODOMAIOR TRANSPORTES - FILIAL RONDONOPOLIS"],["17620","RODOMAIOR TRANSPORTES - FILIAL UBERABA"],["20300","RODOMAM TRANSPORTES"],["3060","RODOMANICA IMPLEMENTOS"],["12934","RODOMAR TRANSPORTES"],["24879","RODOMARCOS TRANSPORTES E LOGISTICA"],["25063","RODOMASSAS"],["7624","RODOMAX"],["8877","RODOMAX TRANSPORTES - FROTA LEVE"],["26934","RODOMEINERZ"],["28010","RODOMOURA"],["21312","RODONAVES TRANSPORTES E ENCOMENDAS"],["27821","RODONICHELE"],["27291","RODOPAG TRANSPORTES"],["27857","RODOPEDRA LOGISTICA"],["13317","RODOPONTA TRANSPORTADORA"],["3023","RODORAIO"],["26862","RODORAK"],["8500","RODOREIS (INATIVO)"],["27964","RODOREIS TRANSPORTES"],["26303","RODOSAFRA - TERCEIROS"],["12893","RODOSAFRA TRANSPORTES RODOVIARIOS"],["27191","RODOSILVER TRANSPORTES"],["7669","RODOSUPER"],["25919","RODOTEC"],["28165","RODOTUCA EXPRESS"],["17914","RODOVERY TRANSPORTES"],["13166","RODOVIARIO NOVA ERA"],["26664","RODOVIARIO SABADIN"],["19823","RODOVIARIO TRANSBUENO LIMITADA"],["27219","RODOVICO TRANSPORTES"],["990","RODOVICO TRANSPORTES - ABASTECIMENTO PRE-PAGO (INATIVO)"],["27183","RODOZINHO TRANSPORTES"],["28078","RODRIGUES FOREST"],["17838","ROGLIO LOGISTICA"],["17821","ROMA CALDEIRARIA E MONTAGENS"],["25978","ROOTCARGO"],["27078","ROSANE BATISTA LEMOS"],["17909","ROSE LOG TRANSPORTES"],["24466","ROTA 340 TRANSPORTES"],["7553","ROTA DO SOL TRANSPORTES"],["1482","ROTABRASIL TRANSPORTES"],["27084","ROTABRAZ"],["25058","ROTELE"],["25921","ROTRANS TRANSPORTES E SERVICOS"],["25488","ROTTA DISTRIBUIDORA DE ALIMENTOS"],["8933","ROTTA TRANSPORTES"],["3391","RR 40 TRANSPORTES"],["9301","RS TRANSPORTES"],["5277","RT TRANSPORTES"],["13488","RTA -TRANSPORTE E LOGISTICA REFRIGERADA"],["24665","RTL - RN TRANSPORTES E LOGISTICA"],["3289","RUFATTO TRANSPORTES"],["17354","RUMA TRANSPORTES"],["26831","RUMO BRASIL CONSULTORIA"],["7446","RZ ENTREGAS"],["26170","S & D TRANSPORTES"],["26870","S E TRANSPORTES"],["25525","S&D QUEIROZ TRANSPORTES E MUDANCAS"],["25555","S.C AVILA TRANSPORTES"],["23648","SAARA DISTRIBUIDORA"],["1479","SABOR SUL"],["2325","SABOR SUL FILIAL CASCAVEL"],["2326","SABOR SUL FILIAL CASCAVEL VELHO"],["2324","SABOR SUL FILIAL ITAIPULANDIA"],["12419","SAFF TRANSPORTES"],["27897","SAFF TRANSPORTES - SMX ROTA PHARMA"],["25044","SAFRA LOG - FILIAL MG"],["25043","SAFRA LOG - FILIAL MS"],["25047","SAFRA LOG - FILIAL PR"],["25049","SAFRA LOG - FILIAL QUIRINOPOLIS GO"],["25045","SAFRA LOG - FILIAL SP"],["27874","SAFRA LOG - FROTA PESADA"],["25042","SAFRA LOG - MATRIZ LEVE"],["26701","SAFRAOESTE CORRETORA"],["24713","SAGA TRANSPORTES"],["24696","SAGA TRANSPORTES - AGREGADOS"],["27942","SAGIX TRANSPORTE"],["26735","SAGIX TRANSPORTES - PRE-PAGO"],["27865","SAIFER - AGREGADOS"],["27792","SAIFER TRANSPORTES"],["17308","SAJOB SERRA"],["23537","SALOG"],["28411","SAME CONSTRUTORA"],["3007","SAN MARTINO TRANSPORTES"],["27293","SAN VITTA"],["13102","SANDRA BORGES"],["8544","SANIVEL"],["27986","SANT'S TRANSPORTES"],["3715","SANTA CLARA PAPEIS"],["7861","SANTA EDWIGES TRANSPORTES"],["26976","SANTA LOG OPERACOES LOGISTICAS"],["24083","SANTA MARIA GM"],["9302","SANTA MARIA TURISMO"],["3815","SANTA SINA TRANSPORTES"],["27022","SANTANA TRANSPORTES"],["25128","SAO JOAO MATERIAIS PARA CONSTRUCAO"],["26181","SAO JOSE TRANSPORTES"],["26566","SAO JOSE TRANSPORTES LOCACAO E GESTAO DE EQUIPAMENTOS E VEICULOS"],["3120","SAO THOMAS COMERCIO DE HORTIFRUTI"],["26481","SAPO HORTIFRUTIGRANJEIROS"],["3958","SAPUCAIA COMERCIO"],["17670","SARTOR TRANSPORTES"],["13261","SAVAR VEICULOS"],["25981","SB TRANSPORTES"],["26792","SC TRANSPORTES"],["26547","SCALA TRANSPORTE E ADMINISTRACAO"],["18793","SCARABELOT IMPLEMENTOS AGRICOLAS"],["7544","SCHNACK TRANSPORTES"],["17818","SCHWANCK ESQUADRIAS DE PVC"],["19371","SD LOGISTICA INTERNACIONAL"],["8470","SEA MASTER LOGISTICA"],["8653","SEA MASTER MARITIMOS"],["25351","SEAHORSE TRANSPORTES E LOGISTICA"],["2485","SEGTRUCK - TK - (ABASTECIMENTO)"],["28135","SEGUIR TRANSPORTES"],["5221","SEGURO TRANSPORTES"],["4864","SERAGLIO"],["27378","SERAGLIO COMERCIO DE PECAS"],["5569","SERGIO NAVA & CIA LTDA"],["27650","SERRA BRASIL"],["25029","SERRA LOGISTICA"],["25312","SERRA TRANSPORTES EXPRESS"],["3009","SERRALOG TRANSPORTES"],["4454","SERRANO TRANSPORTES"],["1025","SERT MUNCK"],["27350","SERTAO PETROLEO"],["4874","SERVICARGA TRANSPORTES"],["13401","SERVICOS DE GUINCHOS BARBOSA"],["17668","SERVIOESTE"],["24680","SERVIOESTE - BARRA DO PIRAI - RJ"],["24674","SERVIOESTE - CAMPOS DOS GOYTACAZES - RJ"],["24675","SERVIOESTE - CANOAS - RS"],["24669","SERVIOESTE - CASCAVEL - PR"],["24671","SERVIOESTE - MARINGA - PR"],["24672","SERVIOESTE - PATOS DE MINAS - MG"],["24670","SERVIOESTE - PESCARIA BRAVA - SC"],["24673","SERVIOESTE - QUEIMADOS - RJ"],["24681","SERVIOESTE - RESENDE - RJ"],["24682","SERVIOESTE - SAO GONCALO - RJ"],["27691","SERVIOESTE - UBERLANDIA - MG"],["24679","SERVIOESTE - VARZEA PAULISTA - SP"],["3762","SERVTECHE"],["9258","SETCEMG"],["1338","SETE RODAS GUINDASTES"],["25161","SETRANSC"],["25345","SEVAL LOG"],["3721","SGB ASSESSORIA"],["24960","SGT LOG"],["28276","SHALON GAS"],["1368","SHARK TRATORES"],["27590","SHEIKLOG"],["12388","SIALVA"],["26817","SIGATRANS LOGISTICA"],["9106","SILVA SOUZA CONSTRUCOES"],["5542","SIMARELLI"],["1357","SIMECAR"],["7390","SIMEIRA LOGISTICA"],["26691","SIMONE APARECIDA PADILHA DE OLIVEIRA"],["17397","SIMPLES ASSISTENCIA A VEICULOS"],["5158","SINOS TRANSPORTES"],["3001","SINTIA GIAZZONI"],["2883","SIQUEIRA TRANSPORTES E SERVICOS"],["25790","SJB EXPRESS TRANSPORTES"],["26777","SKE IMPORTADORA"],["27058","SKE TRANSPORTES"],["25863","SL TRANSPORTES"],["28109","SLG TRANSPORTES"],["17740","SLT TRANSPORTES"],["18942","SLT TRANSPORTES - AGREGADOS"],["17761","SM AGRICOLA"],["17306","SMART EXPRESS TRANSPORTES"],["24921","SMT TRANSPORTES"],["19429","SOBRADIEL SEGURANCA"],["2928","SOFT TRANSPORTES"],["4780","SOL COMERCIO"],["24598","SOL TRANSPORTES LRV"],["28439","SOLAR - FROTA LEVE"],["28160","SOLAR TRANSPORTES - FROTA PESADA"],["17690","SOLO VERDE"],["4772","SOLUTION EXPRESS TRANSPORTES"],["27718","SOLVI BONETTI TRANSPORTES"],["4872","SORVETERIA GURI"],["25159","SORVETERIA JEITO FRIO"],["3251","SOUZA & DIAS TRANSPORTES"],["18566","SOUZA & DUARTE INDUSTRIA DE ALIMENTOS"],["28132","SPARAPAN TRANSPORTES"],["8843","SPESSATTO OPERADOR LOGISTICO"],["25447","SPINA LOG"],["9148","SPK TRANSPORTES"],["22647","SPOLJARIC COMERCIAL DO BRASIL"],["26182","SR TRANSPORTADORA"],["25085","SR TRANSPORTES"],["9303","SS TRANSPORTES"],["28029","SS TREVO"],["22702","SSLOG TRANSPORTES"],["4857","STA MARMORES E GRANITOS"],["28370","STADLER LOGISTICA"],["13550","STAMPA LOGISTICA TRANSPORTES"],["17484","STANG TRANSPORTES"],["2483","STCOOP"],["8496","STCP ENGENHARIA DE PROJETOS"],["27648","STEFANY PEREIRA OLIVEIRA"],["8628","STEIDEL TRANSPORTES"],["8664","STS-SPECIAL TRUCKS SERVICE"],["3127","STURMER ENGENHARIA"],["2968","STURMER TRANSPORTES"],["26667","SUA CARGA"],["25087","SUDDEN TRANSPORTES"],["12430","SUDOESTE TRANSPORTES"],["28826","SUL CONTINENTAL - TERCEIROS"],["3890","SUL CONTINENTAL TRANSPORTES"],["5531","SUL CORTE - RS"],["5549","SUL CORTE - SC"],["5548","SUL CORTE - SP"],["8851","SUL FRONTEIRA"],["4873","SUL FRUTAS"],["8854","SUL LOG OPERACOES LOGISTICAS"],["3512","SUL POLO - (INATIVO)"],["3732","SUL TRANSPORTES"],["24736","SUL, SUDESTE LOGISTICA E TRANSPORTES"],["17116","SULINA COMERCIO DE OLEOS"],["17364","SULINA COMERCIO DE OLEOS | FILIAL CASTANHAL"],["17365","SULINA COMERCIO DE OLEOS | FILIAL LUCAS RIO VERDE"],["17366","SULINA COMERCIO DE OLEOS | FILIAL LUIS EDUARDO MAGALHAES"],["17367","SULINA COMERCIO DE OLEOS | FILIAL LUZIANIA"],["17368","SULINA COMERCIO DE OLEOS | FILIAL PORECATU"],["17369","SULINA COMERCIO DE OLEOS | FILIAL RONDONOPOLIS"],["17762","SULISTA"],["23281","SULISTA - AGREGADOS"],["9166","SUNCLEAR"],["24962","SUPER RODAS"],["1356","SUPER TRUCKS"],["1354","SUPER TRUCKS TRANSPORTES"],["17678","SUPERMERCADO BRASAO"],["26384","SUPERMERCADO PIRAQUARA"],["7587","SUPERTEX"],["22280","SV LOGISTICA"],["24881","SVD SEMINOVOS"],["24880","SVD TRANSPORTES"],["26042","SVD TRANSPORTES - FILIAL SP"],["8961","T MILITAO TRANSPORTES"],["4703","T R NUNES TRANSPORTES"],["28470","T.S.G TRANSPORTES"],["7425","TAANDRE TRANSPORTES"],["12892","TARGETS TRANSPORTES"],["27111","TAYNA RIBEIRO DA SILVA"],["27837","TBEGNINI"],["6239","TBMLOG"],["27562","TC - TRANSPORTE"],["27679","TCA TRANSPORTES E COMERCIO"],["3596","TD TRANSPORTES"],["2482","TDK CORRETORA DE SEGUROS - TK"],["133","TE LOG"],["135","TE LOG F LEVE"],["28815","TEBEX - LOG (POS-PAGO)"],["28388","TEBEX - LOG (PRE-PAGO) - INATIVO"],["26399","TECMAR"],["26413","TECMAR - FILIAL GO"],["27895","TECMAR TRANSPORTES - FILIAL BA"],["27838","TELEBRASIL TRANSPORTES"],["138","TELEMETRIA AGRICOLA"],["2381","TELHACO CAMPO MOURAO"],["2373","TELHACO CASCAVEL LTDA"],["3595","TELHACO GUARAPUAVA"],["1040","TELHACO LONDRINA"],["2374","TELHACO MARINGA"],["2375","TELHACO PARANAVAI"],["2376","TELHACO PATO BRANCO"],["2377","TELHACO PONTA GROSSA"],["2378","TELHACO PRESIDENTE PRUDENTE"],["2379","TELHACO TOLEDO"],["2380","TELHACO UMUARAMA"],["3875","TEMM MOTOCICLETAS"],["17894","TENORA LOGISTICA INTERNACIONAL"],["1438","TERCEIROS AZ TRANSPORTES"],["574","TERCEIROS GHELERE"],["2388","TERCEIROS LC TRANSPORTES"],["26977","TEREJORGIS TRANSPORTES"],["26994","TEREJORGIS TRANSPORTES - AGREGADOS"],["24516","TERMOFRAX COMERCIO E SERVICOS"],["27424","TERRA BRASIL COMBUSTIVEIS"],["12897","TERRA GUINCHOS"],["17310","TERRA PRODUTIVA AGRONEGOCIOS"],["27053","TERRASUL TRANSPORTES E TERRAPLANAGEM"],["8913","TESBA LOGISTICA ARMAZENAGEM E DISTRIBUICAO"],["9089","TESBA LOGISTICA TERCEIROS"],["8701","TESTE ALEXSSANDRO GOTTSCHALK"],["25108","TGC TRANSPORTES E LOGISTICA"],["17332","TGS TRANSPORTE"],["28287","THALLIUM PENTEST"],["8472","THE FLASH LOG"],["13426","THE GRAIN TRANSPORTES RODOVIARIOS"],["26686","THEO TRANSPORTES"],["25806","THIAGO GHESTI"],["26866","THL - TRANSPORTES"],["17667","THV TRANSPORTES"],["17656","THV TRANSPORTES - FILIAL GUARULHOS"],["28018","TIMBRO TRADING"],["22604","TIME LOG"],["25133","TIO CARLO TRANSPORTES E COMERCIO"],["3106","TIREX"],["13149","TIRIVA TRANSPORTES"],["17658","TITAN CARGO TRANSPORTES E LOGISTICA"],["25046","TIXLOG"],["25139","TJB TRANSPORTES"],["1030","TK REGULADORA"],["2478","TK SERVICOS DE GUINCHO"],["23554","TK TRANSPORTES E LOGISTICA"],["26424","TKE - TRANSPORTES KARGO EXPERT DE CEREAIS"],["25199","TKL TRANSPORTES RODOVIARIO"],["26879","TKS TRANSPORTE E LOGISTICA"],["27093","TLGA - TRANSPORTES E LOGISTICA GRALHA AZUL DO BRASIL (INATIVO)"],["17395","TLGA TRANSPORTES E LOGISTICA GRALHA AZUL DO BRASIL"],["3530","TLZ TRANSPORTES"],["3524","TLZ TRANSPORTES - AGREGADOS"],["25537","TMT LOGISTICA"],["24764","TNS TRANSPORTES & LOGISTICA LTDA"],["25149","TOBEMA TRANSPORTADORA"],["26807","TODY TRANSPORTES"],["5344","TOMASI TRANSPORTES"],["26062","TOPFLEX DISTRIBUIDOR"],["28405","TORMANN TRANSPORTES"],["18005","TORSOL PECAS E TRANSPORTES"],["9149","TOSKY TRANSPORTES"],["25676","TPL TRANSPORTES"],["28471","TR7 TRANSPORTES"],["5456","TR BODINHO TRANSPORTES"],["28286","TR CHRYSTIANM"],["2984","TR COELHO"],["5436","TR COELHO - AGREGADOS"],["28608","TR JAVERT"],["25344","TR LIMA"],["20118","TR LUCHESE"],["26133","TR SANTO DEUS"],["28357","TR SILVEIRA"],["27437","TR TAPIA TRANSPORTADORA"],["18957","TRACADO CONSTRUCOES E SERVICOS"],["3961","TRACKING TRANSPORTES"],["1139","TRANS30 TOUR"],["27031","TRANS - BURG"],["13023","TRANS AGILE"],["23999","TRANS ASTRA"],["28183","TRANS BARELLA"],["17410","TRANS BS TRANSPORTES"],["27546","TRANS CARDOSO"],["13386","TRANS CARLOTTI TRANSPORTES"],["3891","TRANS CARRIER"],["4771","TRANS CATARATAS"],["18781","TRANS CATELAN"],["7399","TRANS DIAMANTE"],["25390","TRANS FABULA"],["25821","TRANS FALLS"],["23552","TRANS FAMILY"],["25450","TRANS FL-TRANSPORTES E LOGISTICA DE CARGAS"],["27254","TRANS GOBBI"],["4704","TRANS HL"],["3705","TRANS KARNOPP"],["5090","TRANS MAGNABOSCO"],["3170","TRANS MIGUEL"],["22654","TRANS NAVI LOGISTICA LTDA"],["2744","TRANS NOGUEIRA TRANSPORTES"],["28556","TRANS PULTZ - P&P LOG"],["7472","TRANS RR"],["2335","TRANS SEGURO"],["24741","TRANS TIJOLAO"],["3518","TRANS TOMAZINI"],["25155","TRANS TUCCANO"],["27992","TRANS WEBBER"],["3634","TRANS-BLESSED"],["24794","TRANS-CASATTO"],["13075","TRANS-CURVA TRANSPORTES"],["27184","TRANS-INACIO"],["2837","TRANS-MARTINS"],["27670","TRANS-PIZZATTO"],["28158","TRANS-PIZZATTO - FILIAL SP"],["25656","TRANS-TEFANIN TRANSPORTES"],["693","TRANS-ZANETI"],["4916","TRANS-ZANETI - BENEFICIO"],["3929","TRANS. LUD. TOZZO F"],["3674","TRANS. LUD. TOZZO M"],["25854","TRANSABRIL"],["4928","TRANSADI"],["26259","TRANSAGIL - FROTA LEVE"],["26025","TRANSAGIL TRANSPORTES DE CARGA"],["3124","TRANSALVIO"],["22946","TRANSAOL LOG"],["5560","TRANSARDO"],["4453","TRANSBLANK"],["2560","TRANSBOCHNIA"],["28215","TRANSBOSSONI"],["25826","TRANSBOTTAN"],["24095","TRANSBRITO"],["9006","TRANSCAMARGO BARRETO"],["27958","TRANSCAMARGOS"],["567","TRANSCAMILA - IBIPORA"],["27733","TRANSCAMILA - IBIPORA - AGREGADOS"],["530","TRANSCAMILA - RONDONOPOLIS"],["568","TRANSCAMILA - RS"],["27485","TRANSCARE"],["25224","TRANSCAT TRANSPORTES"],["1478","TRANSCATIVA CAMBE"],["2405","TRANSCATIVA F LEVE"],["1379","TRANSCATIVA F PESADA"],["4360","TRANSCELSO"],["17706","TRANSCODIL"],["13252","TRANSCOELHO TRANSPORTES DE CARGAS MUDANCAS E SERVICOS"],["25912","TRANSCOMEXGG"],["3917","TRANSCOMPANY"],["25813","TRANSCORDEIRO"],["25526","TRANSDAG-TRANSPORTES"],["5190","TRANSDALLA TRANSPORTES LTDA"],["2616","TRANSDESK SERVICE - TK"],["2618","TRANSDESK SERVICE SBC - TK"],["23458","TRANSDIAS"],["3646","TRANSDOLLY"],["19042","TRANSDTA TRANSPORTES E ASSESSORIA"],["2773","TRANSDUARTE"],["20677","TRANSFE - F DA SILVA LEITE"],["20689","TRANSFE - SUELI DA SILVA LEITE"],["26804","TRANSFER TRANSPORTES"],["12862","TRANSFERINHA"],["25538","TRANSFERNATA"],["3074","TRANSFORM"],["2357","TRANSFRIZON"],["28169","TRANSGANSO LOG"],["26277","TRANSGENIVAS TRANSPORTES"],["2316","TRANSGREGO TRANSPORTES"],["26047","TRANSGUAPORE"],["5493","TRANSINACIO TRANSPORTES"],["3946","TRANSJAGUAR"],["13537","TRANSJK TRANSPORTES RODOVIARIOS"],["3777","TRANSJOIR"],["17891","TRANSJORDANO"],["4643","TRANSJORNAL ENCOMENDAS"],["4641","TRANSJORNAL TRANSPORTES"],["4650","TRANSKARRIER"],["95","TRANSKARRIER - DESATIVADA"],["12401","TRANSKEJERO'S"],["3098","TRANSLAGUNA"],["26944","TRANSLENON TRANSPORTES"],["24258","TRANSLEVE TRANSPORTE"],["8498","TRANSLIMP"],["1140","TRANSLINE"],["2627","TRANSLIQUIDO TRANSPORTES"],["4803","TRANSLO"],["26365","TRANSLONDRINENSE TRANSPORTES"],["27016","TRANSLOS"],["17499","TRANSLUAN TRANSPORTES"],["20965","TRANSLUMA TRANSPORTES RODOVIARIOS"],["18564","TRANSLUTE"],["24870","TRANSLUTE TRANSPORTES RODOVIARIOS - FILIAL ES"],["25266","TRANSLUTE TRANSPORTES RODOVIARIOS - FILIAL PR"],["24754","TRANSLUTE TRANSPORTES RODOVIARIOS - FILIAL RJ"],["382","TRANSMAC"],["26656","TRANSMAEL TRANSPORTES"],["28015","TRANSMAJA"],["17902","TRANSMANANCIAL"],["24604","TRANSMANANCIAL TRANSPORTE LTDA"],["27118","TRANSMANARA"],["27141","TRANSMARIANO TRANSPORTES E LOGISTICA"],["25816","TRANSMARQUES TRANSPORTE RODOVIARIO DE CARGAS"],["3191","TRANSMART"],["28350","TRANSMARTINS TRANSPORTE ( PEDAGIO )"],["28253","TRANSMARTINS TRANSPORTE (ABASTECIMENTO)"],["13496","TRANSMASUT"],["17386","TRANSMASUT TRANSPORTE - FILIAL BENEVIDES"],["17383","TRANSMASUT TRANSPORTES - FILIAL BETIM"],["17476","TRANSMASUT TRANSPORTES - FILIAL BRASILIA"],["17474","TRANSMASUT TRANSPORTES - FILIAL CANDEIAS"],["17384","TRANSMASUT TRANSPORTES - FILIAL PAULINIA"],["17477","TRANSMASUT TRANSPORTES - FILIAL PORTO NACIONAL"],["17473","TRANSMASUT TRANSPORTES - FILIAL RONDONOPOLIS"],["17475","TRANSMASUT TRANSPORTES - FILIAL SAO LUIS"],["17385","TRANSMASUT TRANSPORTES - FILIAL SENADOR CANEDO"],["3956","TRANSMATTEI TRANSPORTES"],["26140","TRANSMENDES TRANSPORTES E BLOCOS"],["27685","TRANSMETAL TRANSPORTES"],["26403","TRANSMILK TRANSPORTES ESPECIAIS"],["2946","TRANSMOR TRANSPORTES"],["17290","TRANSNASP TRANSPORTE RODOVIARIO"],["25448","TRANSNIL TRANSPORTES"],["2855","TRANSP AUGUSTA SP"],["544","TRANSP VERDES CAMPOS"],["706","TRANSP VERDES CAMPOS - BICACAMBA"],["3108","TRANSPACOTE"],["25157","TRANSPADIA TRANSPORTES DE CARGAS"],["7612","TRANSPAESE"],["26641","TRANSPARANA LOGISTICA"],["3681","TRANSPARENCIA TRANSPORTES"],["8742","TRANSPECIAIS"],["5136","TRANSPEDROSA"],["7329","TRANSPEDROSA - FROTA LEVE"],["17577","TRANSPEDROSA S/A - FILIAL ARCOS"],["17214","TRANSPEDROSA S/A - FILIAL BAHIA"],["17370","TRANSPEDROSA S/A - FILIAL DE BETIM"],["17279","TRANSPEDROSA S/A - FILIAL GOIAS"],["16823","TRANSPEDROSA S/A - FILIAL PERNAMBUCO"],["17371","TRANSPEDROSA S/A - FILIAL RONDONOPOLIS"],["17218","TRANSPEDROSA S/A - FILIAL SAO PAULO"],["17286","TRANSPEDROSA S/A - FILIAL SERGIPE"],["17372","TRANSPEDROSA S/A - FILIAL UBERLANDIA"],["26568","TRANSPETRONIO TRANSPORTES"],["2875","TRANSPIMAR LOGISTICA"],["3948","TRANSPOLI TRANSPORTES"],["28474","TRANSPORES SCHMOELLER - (PEDAGIO)"],["17837","TRANSPORTADORA 7 FLEXAS"],["24623","TRANSPORTADORA & COMERCIO LUNARDI"],["25219","TRANSPORTADORA & COMERCIO LUNARDI - (INATIVO)"],["26498","TRANSPORTADORA AGUA VIVA"],["17739","TRANSPORTADORA AMIZADE"],["25166","TRANSPORTADORA ANDRADE"],["539","TRANSPORTADORA ANDREACI"],["27544","TRANSPORTADORA ANTONELLA"],["2345","TRANSPORTADORA AP"],["24260","TRANSPORTADORA ASA BRANCA"],["27080","TRANSPORTADORA BEIRA RIO"],["26141","TRANSPORTADORA BOA VIAGEM"],["3063","TRANSPORTADORA BRASIL CENTRAL"],["4951","TRANSPORTADORA CADOMAR"],["24592","TRANSPORTADORA CAJU"],["3668","TRANSPORTADORA CARAVAGGIO"],["3679","TRANSPORTADORA CEU AZUL"],["25080","TRANSPORTADORA CONTATTO"],["24961","TRANSPORTADORA CONTATTO (DESATIVADO)"],["25570","TRANSPORTADORA COUTO"],["1037","TRANSPORTADORA CRISNORA"],["5640","TRANSPORTADORA DA COSTA"],["28142","TRANSPORTADORA DAL BOSCO"],["26020","TRANSPORTADORA E COMERCIAL LEBOM"],["3514","TRANSPORTADORA EDUARDO"],["8960","TRANSPORTADORA FAZENDA SANTO ANTONIO"],["8409","TRANSPORTADORA FELIPE"],["2564","TRANSPORTADORA GIORDANI"],["8449","TRANSPORTADORA GLI"],["24052","TRANSPORTADORA GRAO VERDE"],["8852","TRANSPORTADORA H F CARGAS"],["20379","TRANSPORTADORA HAMMES"],["5600","TRANSPORTADORA HEFESTO"],["24771","TRANSPORTADORA IBERNARDI"],["28130","TRANSPORTADORA IRMAOS DIAS"],["19559","TRANSPORTADORA JPM"],["487","TRANSPORTADORA JR"],["7565","TRANSPORTADORA KAROBAFOZ"],["8865","TRANSPORTADORA KATIA"],["2574","TRANSPORTADORA LABUTA"],["17521","TRANSPORTADORA LAGUNA BLANCA"],["25138","TRANSPORTADORA MACHADO JUNIOR"],["17876","TRANSPORTADORA MAHLE"],["4657","TRANSPORTADORA MARCONDES"],["17911","TRANSPORTADORA MARTINELLI"],["17665","TRANSPORTADORA MARUMAN"],["17787","TRANSPORTADORA MARUMAN - FILIAL"],["25818","TRANSPORTADORA MENEGUEL"],["24019","TRANSPORTADORA MINUANO"],["22194","TRANSPORTADORA MIORANDO"],["26609","TRANSPORTADORA NICHELE"],["8956","TRANSPORTADORA NIMEC"],["25141","TRANSPORTADORA NOVA ESPERANCA"],["19274","TRANSPORTADORA NOVA RESOLUCAO"],["27957","TRANSPORTADORA NOVA TORINO"],["3816","TRANSPORTADORA PEREGRINA"],["26684","TRANSPORTADORA POWER"],["27607","TRANSPORTADORA PRA FRENTE BRASIL"],["25970","TRANSPORTADORA PRESIDENTE"],["12420","TRANSPORTADORA RAZERA"],["3110","TRANSPORTADORA REAL 94"],["17333","TRANSPORTADORA REAL 94 - BENEFICIOS"],["3511","TRANSPORTADORA REAL 94 - FROTA LEVE"],["25179","TRANSPORTADORA RODOMASTER"],["26445","TRANSPORTADORA RODOMASTER - FILIAL PR"],["26415","TRANSPORTADORA RODOMEU"],["7442","TRANSPORTADORA SALESSE"],["12914","TRANSPORTADORA SAMA"],["13520","TRANSPORTADORA SANTA IZABEL"],["28355","TRANSPORTADORA SAO BENTO"],["26959","TRANSPORTADORA SCHRAIER"],["27123","TRANSPORTADORA SOUZA & MONFREDINI"],["7868","TRANSPORTADORA TABOR"],["26494","TRANSPORTADORA TABORDA"],["27688","TRANSPORTADORA TABORDA - FILIAL SP"],["4404","TRANSPORTADORA TAKANO"],["8667","TRANSPORTADORA TELLES TEIXEIRA"],["26492","TRANSPORTADORA TEMPO"],["7368","TRANSPORTADORA THALIA"],["3182","TRANSPORTADORA TRANSVR"],["17471","TRANSPORTADORA TUON"],["2871","TRANSPORTADORA VALE DA SERRA"],["9266","TRANSPORTADORA VALE VERDE"],["7371","TRANSPORTADORA VICTOR H.C."],["3139","TRANSPORTE FRANCISCONI"],["28082","TRANSPORTE GUCKERT"],["17826","TRANSPORTE RODOVIARIO DE CARGAS ZAPPELLINI"],["18775","TRANSPORTE RODOVIARIO DE CARGAS ZAPPELLINI - FILIAL - (INATIVO)"],["8790","TRANSPORTE SANTA MARIA"],["27085","TRANSPORTE XANDAO"],["600","TRANSPORTES AGATHA"],["24688","TRANSPORTES ALBERTINA"],["18147","TRANSPORTES ANGELINA"],["24737","TRANSPORTES ARI"],["17781","TRANSPORTES BAGGETO"],["4552","TRANSPORTES BELINSKI"],["28119","TRANSPORTES BIONDI"],["4445","TRANSPORTES BUBI"],["25695","TRANSPORTES CARINE"],["24730","TRANSPORTES CASARINO"],["25748","TRANSPORTES CAVALINHO"],["8462","TRANSPORTES CIVARDI"],["25490","TRANSPORTES CJ"],["27072","TRANSPORTES DANGELA"],["26250","TRANSPORTES DE CARGA FIOR"],["17896","TRANSPORTES DELLA VOLPE"],["26379","TRANSPORTES DOM JOAQUIM"],["5492","TRANSPORTES E COMERCIO ADEMIR GENIS"],["24121","TRANSPORTES E NALIN"],["17910","TRANSPORTES EXPRESSO 24 HORAS"],["27060","TRANSPORTES FARIAS FAZ"],["9033","TRANSPORTES FATIMA"],["27599","TRANSPORTES FRANCISCO"],["3260","TRANSPORTES FRANCISCONI - MATRIZ"],["26774","TRANSPORTES FRV"],["5453","TRANSPORTES GABARDO"],["4767","TRANSPORTES GNP"],["24797","TRANSPORTES GRAL"],["19671","TRANSPORTES GRINGO"],["17594","TRANSPORTES GRITSCH"],["4944","TRANSPORTES H.A. MALACARNE"],["24606","TRANSPORTES HORIZONTE FRIOS"],["25445","TRANSPORTES I.M"],["28320","TRANSPORTES IRMAOS STEFANELLO"],["25626","TRANSPORTES J RODRIGO"],["5007","TRANSPORTES JOVIWAN"],["24920","TRANSPORTES LUCO"],["17632","TRANSPORTES MACANEIRO"],["26230","TRANSPORTES MAGALHAES BENEVIDES"],["19089","TRANSPORTES MAHLER"],["3909","TRANSPORTES MARES DO SUL"],["2887","TRANSPORTES MASSALAI"],["27354","TRANSPORTES MAURICIO"],["27094","TRANSPORTES MEISEN"],["26410","TRANSPORTES MENEGAZZI"],["22177","TRANSPORTES MONIQUE"],["26938","TRANSPORTES MULLER E KLEIN"],["3522","TRANSPORTES NATAL"],["4862","TRANSPORTES NELORE"],["5504","TRANSPORTES OURO NEGRO"],["12917","TRANSPORTES OURO NEGRO - FILIAL"],["24815","TRANSPORTES OURO NEGRO TERCEIROS"],["6104","TRANSPORTES PALLAORO"],["25683","TRANSPORTES PAULISTA"],["28150","TRANSPORTES PELLIZZER"],["26531","TRANSPORTES PITASSI RJ"],["28398","TRANSPORTES POLONI"],["1072","TRANSPORTES PORTELLA"],["3639","TRANSPORTES PRATAVERA"],["26101","TRANSPORTES R.R. DRI"],["2624","TRANSPORTES RAMBO"],["25485","TRANSPORTES RASADOR"],["4555","TRANSPORTES RODO KIKO"],["17651","TRANSPORTES RODOSOL"],["24803","TRANSPORTES RODOWAY"],["17380","TRANSPORTES ROHLOFF"],["18014","TRANSPORTES ROSSI & CANEVER"],["19273","TRANSPORTES SANTIAGO"],["28152","TRANSPORTES SBA"],["27375","TRANSPORTES SCHMOELLER"],["27199","TRANSPORTES SEAHORSE"],["8732","TRANSPORTES SERAFIM"],["12372","TRANSPORTES SILVEIRA - TSG"],["26526","TRANSPORTES SPOLIER"],["27848","TRANSPORTES SQUIZZATO"],["4554","TRANSPORTES TD"],["17307","TRANSPORTES TRANS BERTIN"],["13513","TRANSPORTES TRANSLOVATO"],["22348","TRANSPORTES TREMEA"],["25215","TRANSPORTES TREMEA - FILIAL AM"],["24740","TRANSPORTES TREMEA -FILIAL MT"],["5686","TRANSPORTES VALTRIN"],["3109","TRANSPORTES VELLOSO LEAL"],["6789","TRANSPORTES VIANA"],["5094","TRANSPORTES VINICIUS"],["17305","TRANSPORTES VIZZOTTO"],["24530","TRANSPORTES VO GENI"],["26205","TRANSPORTES WIPAL"],["4431","TRANSPORTES WOLF"],["25687","TRANSPORTES WOLSCHICK"],["17483","TRANSPORTES XIMENES"],["17679","TRANSPORTES ZANINI"],["27447","TRANSPOWER"],["26968","TRANSPRADO LOGISTICA"],["26529","TRANSPREGO"],["2343","TRANSPRESSOTO"],["2442","TRANSPROFISSIONAL TRANSPORTES URGENTES"],["28496","TRANSPROGRESSO"],["25841","TRANSRAPIDO SINAL VERDE - FILIAL ALTA FLORESTA"],["25845","TRANSRAPIDO SINAL VERDE - FILIAL CAMPO VERDE"],["25844","TRANSRAPIDO SINAL VERDE - FILIAL COLIDER"],["25839","TRANSRAPIDO SINAL VERDE - FILIAL LUCAS DO RIO VERDE"],["25840","TRANSRAPIDO SINAL VERDE - FILIAL MATUPA"],["25842","TRANSRAPIDO SINAL VERDE - FILIAL NOVA MUTUM"],["25804","TRANSRAPIDO SINAL VERDE - FILIAL PRIMAVERA DO LESTE"],["25843","TRANSRAPIDO SINAL VERDE - FILIAL RONDONOPOLIS"],["25834","TRANSRAPIDO SINAL VERDE - FILIAL SINOP"],["25838","TRANSRAPIDO SINAL VERDE - FILIAL SORRISO"],["25835","TRANSRAPIDO SINAL VERDE - FILIAL TANGARA DA SERRA"],["25631","TRANSRAPIDO SINAL VERDE - MATRIZ"],["4814","TRANSRIC TRANSPORTES"],["17326","TRANSRIMA TRANSPORTES"],["27951","TRANSRIMA TRANSPORTES - FILIAL ARROIO DO MEIO - RS"],["17417","TRANSRIMA TRANSPORTES - FILIAL ITUPEVA - SP"],["27949","TRANSRIMA TRANSPORTES - FILIAL MARABA - PA"],["27948","TRANSRIMA TRANSPORTES - FILIAL RIO VERDE - GO"],["17418","TRANSRIMA TRANSPORTES - FILIAL VARZEA GRANDE - MT"],["27950","TRANSRIMA TRANSPORTES - FILIAL VILHENA - RO"],["27947","TRANSRIMA TRANSPORTES - LONDRINA - PR"],["1070","TRANSRONI"],["25483","TRANSSUED LOGISTICA"],["3868","TRANSTAC TRANSPORTES"],["24033","TRANSTAMAR"],["25181","TRANSTATIN"],["8387","TRANSTHIAGO"],["27722","TRANSTOCHA LTDA"],["28435","TRANSTODON"],["3656","TRANSTRIPLICE"],["27120","TRANSTURCO TRANSPORTES"],["25654","TRANSTUSA"],["8570","TRANSUICA"],["3","TRANSVALE"],["8481","TRANSVALE AGREGADO"],["1473","TRANSVALE DESATIVADO"],["13","TRANSVALE F LEVE MATRIZ"],["1462","TRANSVALE FILIAL ARACATUBA"],["1463","TRANSVALE FILIAL ARAUCARIA"],["17830","TRANSVALE FILIAL BAHIA"],["3955","TRANSVALE FILIAL BAHIA - (INATIVO)"],["1466","TRANSVALE FILIAL BIOMASSA"],["2605","TRANSVALE FILIAL CAPAO BONITO"],["1472","TRANSVALE FILIAL CASCAVEL"],["1467","TRANSVALE FILIAL CATANDUVA"],["13313","TRANSVALE FILIAL CAXIAS DO SUL"],["1475","TRANSVALE FILIAL CORDEIROPOLIS"],["1470","TRANSVALE FILIAL CUBATAO"],["1476","TRANSVALE FILIAL GOIAS"],["13540","TRANSVALE FILIAL GUARAPUAVA"],["1471","TRANSVALE FILIAL LONDRINA"],["1465","TRANSVALE FILIAL MARINGA / CAMPO MOURAO"],["1477","TRANSVALE FILIAL MINAS GERAIS"],["1469","TRANSVALE FILIAL MS / MT"],["1464","TRANSVALE FILIAL OURINHOS"],["1474","TRANSVALE FILIAL PARANAGUA"],["17396","TRANSVALE FILIAL SUMARE"],["4485","TRANSVALE TERCEIROS"],["17618","TRANSVERDE TRANSPORTES E LOGISTICAS"],["27062","TRANSVERMELHO TRANSPORTES"],["27286","TRANSVIDAL"],["2748","TRANSZAK TRANSPORTES"],["27074","TRANSZANDONA"],["27528","TRANSZILLI - FILIAL APARECIDA DE GOIANIA/GO"],["27534","TRANSZILLI - FILIAL ARARAS/SP"],["27536","TRANSZILLI - FILIAL BRASILIA/DF"],["27529","TRANSZILLI - FILIAL CAMPINAS/SP"],["27535","TRANSZILLI - FILIAL MANAUS/AM"],["27532","TRANSZILLI - FILIAL MARITUBA/PA"],["27531","TRANSZILLI - FILIAL SAO PAULO/SP"],["27538","TRANSZILLI - FILIAL VARZEA GRANDE/MT"],["524","TRANZAL"],["8520","TRATO FINO"],["25343","TRBSUL TRANSPORTES E LOGISTICA"],["28468","TRDONE LTDA"],["17304","TRENTIN & TRENTIN TRANSPORTES"],["25273","TRES J COMERCIAL"],["7422","TREVISAN AGRONEGOCIOS"],["5169","TREVO SUL TRANSPORTES LTDA"],["5053","TRIANGULO AUTO TRUCK CENTER E TRANSPORTES"],["26857","TRIUNFO AGRONEGOCIOS"],["25361","TROCA TRANSPORTES"],["17569","TRR CENZE COMERCIO E TRANSPORTES DE COMBUSTIVEIS"],["17703","TRR CENZE COMERCIO E TRANSPORTES DE COMBUSTIVEIS - FILIAL MS"],["27871","TRR TRATAMENTO DE RESIDUOS"],["8710","TRR-SANTA LUCIA"],["2","TRUCK PAG TESTES"],["24411","TRUCKDOOR - TRANSPORTE"],["96","TRUCKPAG CLIENTE"],["5424","TRZ TRANSPORTES LTDA"],["2484","TS - TRANSDESK SERVICE - TK"],["27482","TS TRANSPORTES"],["25272","TSJ TRANSPORTES"],["25846","TSJ TRANSPORTES - FILIAL CABO DE SANTO AGOSTINHO"],["25847","TSJ TRANSPORTES - FILIAL FEIRA DE SANTANA"],["28817","TST TRANSPORTES"],["20405","TSUR TRANSPORTES"],["25657","TURAMIX"],["25942","TURAMIX - ALEXANDRE TURAZZI"],["25945","TURAMIX - FILIAL CRICIUMA"],["25946","TURAMIX - FILIAL MARACAJA"],["25944","TURAMIX - FILIAL SAO JOSE DOS AUSENTES"],["25943","TURAMIX - FILIAL TREZE DE MAIO"],["4553","TURMA DO ACAI"],["8889","TWR TRANSPORTES"],["3584","U2LOG"],["3044","UFS"],["3832","UFS TERCEIROS"],["28083","UGEDA LOGISTICA"],["26845","UILIAN TRANSPORTES"],["27870","ULLIER TRANSPORTES"],["27659","ULTRAVIAS SINALIZACAO - (INATIVO)"],["20960","UNIAO NACIONAL TRANSPORTES"],["28362","UNIAO TRANSPORTES"],["26496","UNIAO TRANSPORTES - GM"],["26248","UNICA TRANSPORTES"],["27357","UNICA TRANSPORTES - AGREGADOS"],["7539","UNICAP"],["17898","UNICAP RECAPAGEM"],["3198","UNIDAO AGCO"],["922","UNIDAO TRANSPORTES"],["24059","UNIDAO TRANSPORTES - FROTA LEVE"],["2702","UNIDASUL DISTRIBUIDORA"],["9317","UNIDOS CARGAS SUL DE MINAS LTDA"],["5154","UNIGRAOS TRANSPORTES"],["12477","UNIMED ENCOSTA DA SERRA"],["4980","UNISOL"],["13130","UNIUS TRANSPORTES"],["2476","UNUS HOLDING - TK"],["27487","URANOLOG SOLUCOES DE TRANSPORTES"],["27811","URC TRIANGULO MINEIRO"],["3425","US CARGO TRANSPORTE"],["7585","USE LOG"],["27391","V D S INDUSTRIA E COMERCIO DE MADEIRAS"],["2432","V+PARKING"],["18021","VALE DE ESCOL LOGISTICA"],["26121","VALEMIX - FILIAL GOVERNADOR VALADARES"],["26209","VALEMIX - FILIAL JOAO MONLEVADE"],["26243","VALEMIX - FILIAL OURO BRANCO"],["26239","VALEMIX - FILIAL SANTANA DO PARAISO"],["26117","VALEMIX - MATRIZ TIMOTEO"],["26199","VALERIA DE SOUZA CARNEVALI TRANSPORTES LTDA"],["26947","VALERIA LUIZA COVO MARTINES"],["24648","VALOR TRANSPORTES"],["24733","VANDERLEI COZER"],["22834","VANDERLEI FELISBERTO AMANCIO - VLOG"],["3004","VANIR CARLOS ROBETTI"],["7620","VAW LOG"],["28090","VDA LOG"],["27070","VELOCI TRANSPORTES"],["24934","VEM GAS"],["19047","VENTURE CARGO LOGISTICA E TRANSPORTES"],["28144","VERDAO CONSTRUCAO (PEDAGIO)"],["28081","VERDAO CONSTRUCAO E ACABAMENTO"],["8936","VERTICAL"],["28087","VERUS TRANSPORTES"],["22843","VERZASUL"],["26068","VG TRANSPORTES"],["5641","VIA CAMPOS TRANSPORTES"],["12373","VIA CARGAS TRANSPORTES"],["7589","VIA GROUP"],["9059","VIA GROUP - MAFRA - SC"],["24030","VIA GROUP - OP BOM CONSELHO"],["18542","VIA GROUP - OP CACAU"],["17543","VIA GROUP - OP CARAMBEI"],["24044","VIA GROUP - OP CORUMBAIBA"],["24040","VIA GROUP - OP DOVERLANDIA"],["24042","VIA GROUP - OP GARANHUNS"],["24041","VIA GROUP - OP GOIANIA"],["24039","VIA GROUP - OP LAVRAS"],["24043","VIA GROUP - OP TAPEJARA"],["19368","VIA GROUP - OP UNAI"],["9058","VIA GROUP - TEOFILO OTONI - MG - (INATIVO)"],["17555","VIA GROUP OP - CAMPINA VERDE"],["13390","VIA GROUP OP BARRA MANSA - TRES RIOS - RJ"],["13389","VIA GROUP OP PARA DE MINAS - POMPEO - CURVELO"],["13391","VIA GROUP OP TEOFILO OTONI"],["27490","VIA MINAS LOGISTICA"],["1348","VIA ZAP"],["28136","VIAMILK TRANSPORTES"],["2682","VIASUL LOGISTICA"],["27731","VIATUR"],["13367","VICATO ALIMENTOS"],["4653","VIDA LOGISTICA"],["27288","VIDAL LOGISTICA"],["26666","VIDAL TRANSPORTE"],["24412","VIDEIRA TRANSPORTES RODOVIARIOS"],["24546","VIDRAMA"],["3006","VILDIVALE"],["2999","VILELA TRANSPORTES"],["5614","VILFER COMERCIO DE METAIS"],["27542","VIMAZI - FILIAL ARARAS/SP"],["27541","VIMAZI - FILIAL CARIACICA/ES"],["25256","VINAL & JESUS TRANSPORTES"],["14874","VINHEDOS TRANSPORTES"],["24594","VISAR TRANSPORTES"],["26937","VISTO LOCACOES"],["27284","VITASUL LOGISTICA"],["24087","VITLOG TRANSPORTES"],["26272","VITOR HUGO SEBBEN AGLIARDI"],["26935","VITOR PALADINI"],["4955","VITORIA GABRIELLA TRANSPORTES"],["26697","VIXPAR - ARACRUZ"],["26696","VIXPAR - IMPERATRIZ"],["26973","VIXPAR - MACAE"],["25581","VIXPAR - MUCURI"],["25905","VIXPAR - OTACILIO COSTA"],["25904","VIXPAR - PECEM"],["26273","VL GARCIA"],["4526","VLP TRANSPORTES"],["13333","VOLCANO TRANSPORTES E LOGISTICA"],["13160","VORTEX"],["17756","VORTEX - OPERACAO RNG"],["27725","VORTEX TRANSPORTES"],["25185","VR CAMILLO TRANSPORTES E LOGISTICA"],["24721","VRA TRANSPORTES"],["26500","VX CONSULT E SERVICES"],["5020","W & A TRANSPORTES"],["13174","W D A IMPLEMENTOS RODOVIARIOS"],["4511","W&L TRANSPORTES"],["25926","W. HONORIO"],["13468","W.L. BRUSCAGIN"],["27177","WAFRAN TRANSPORTE E LOGISTICA"],["27196","WAFRAN TRANSPORTE E LOGISTICA - FILIAL MT"],["26649","WBLOG"],["2940","WDF SEGUROS"],["18113","WELINTON LUIS HOFF"],["7564","WF GUINCHOS"],["3302","WHLOG"],["2873","WINGS TRANSPORTADORA"],["27433","WJ TRANSPORTES"],["28491","WK LOGISTICA E TRANSPORTES"],["8745","WOODS BRASIL"],["8499","WORK EXPRESS"],["26665","WORK TRANSPORTES"],["9131","WR TRANSPORTE"],["25913","WR TRANSPORTES"],["27501","WRG LOG"],["28305","WRTRANSLOG"],["2415","WS TRANSPORTES FILIAL"],["2404","WS TRANSPORTES MATRIZ"],["5529","WSC LOGISTICA"],["659","X GLOBAL LOGISTICA"],["24124","XAP TRANSPORTE"],["26769","XCAR - DESTAQUE DISTRIBUIDORA"],["3156","XPERTO TRANSPORTE"],["26851","YES MOVEIS E CONFECCOES"],["25664","YV MATERIAL RECICLAVEL"],["18977","Z3T EXPRESS"],["2584","Z TRANSPORTES"],["26506","ZALF SISTEMAS"],["5241","ZANIN TRANSPORTES E LOGISTICA"],["9132","ZANON & FANTIN"],["26706","ZB TRANSPORTES"],["8789","ZE PNEUS"],["21685","ZE PNEUS - LUCAS"],["17714","ZERO HUM LOGISTICA E TRANSPORTE"],["27506","ZILLI - FILIAL ANAPOLIS/GO"],["27507","ZILLI - FILIAL ARAGUAINA/TO"],["27530","ZILLI - FILIAL CUIABA/MT"],["27524","ZILLI - FILIAL GURUPI/TO"],["27514","ZILLI - FILIAL MARITUBA/PA"],["27505","ZILLI - FILIAL RIO VERDE/GO"],["27520","ZILLI - FILIAL SENADOR CANEDO/GO"],["27503","ZILLI PNEUS"],["27117","ZNT TRANSPORTES"],["27900","ZOO FLORA TRANSPORTES"],["26750","ZOTTI TRANSPORTES"],["22279","ZUCOLOTO TRANSPORTES"],["13068","2 S TRANSPORTES"],["28014","3R FUSION"],["136","3SAT"],["25630","4 A MADEIRAS"]];

    // =========================================================================
    // V62: AUTOCOMPLETE CLIENTES + ID TRAVADO + ORDEM CRONOLÓGICA (RECENTES NO TOPO)
    //      + PARCEIRO FIXO FINANCEIRO & ALINHADO EM LARGURA TOTAL
    //      + VALOR UNITÁRIO DINÂMICO -> QUANTIDADE -> VALOR TOTAL AUTOMÁTICO
    //      + APROVAÇÃO GESTOR (FÁBIO) + BOTÃO 1-CLIQUE FINANCEIRO
    // =========================================================================
    (function() {
      var CC_MANAGER = "fabio.oliveira@truckpag.com.br";
      var EX_META_KEY = "truckpag_exemption_meta_v55";
      var unitPriceCents = 0;
      var isSubmittingDemand = false;
      var currentWizardStep = 1;
      var drawerClientEmailList = [];
      var drawerClientEmailIdx = 0;
      var queueKpiFilterMode = "";

      // -----------------------------------------------------------------------
      // A) ÍNDICE DE BUSCA RÁPIDA DE CLIENTES ATIVOS (NOME FANTASIA -> ID)
      // -----------------------------------------------------------------------
      function normSearchStr(s) {
        return String(s || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();
      }

      var CLIENT_LIST = (window.TP_ACTIVE_CLIENTS_DB || []).map(function(pair) {
        var id = String(pair[0] || "").trim();
        var name = String(pair[1] || "").trim();
        return { id: id, name: name, norm: normSearchStr(name), idNorm: id.toLowerCase() };
      });

      var CLIENT_BY_EXACT_NAME = {};
      CLIENT_LIST.forEach(function(c) {
        if (c.norm && !CLIENT_BY_EXACT_NAME[c.norm]) CLIENT_BY_EXACT_NAME[c.norm] = c;
      });

      function findExactClientByName(nameStr) {
        var n = normSearchStr(nameStr);
        return n ? (CLIENT_BY_EXACT_NAME[n] || null) : null;
      }

      function searchClients(query, limit) {
        var q = normSearchStr(query);
        if (!q) return [];
        var tokens = q.split(/\s+/).filter(Boolean);
        var starts = [];
        var contains = [];
        var maxOut = limit || 25;

        for (var i = 0; i < CLIENT_LIST.length; i++) {
          var c = CLIENT_LIST[i];
          var matchAll = true;
          for (var t = 0; t < tokens.length; t++) {
            var tk = tokens[t];
            if (c.norm.indexOf(tk) === -1 && c.idNorm.indexOf(tk) === -1) {
              matchAll = false;
              break;
            }
          }
          if (!matchAll) continue;
          if (c.norm.indexOf(q) === 0 || c.idNorm === q) starts.push(c);
          else contains.push(c);
          if (starts.length >= maxOut) break;
        }
        return starts.concat(contains).slice(0, maxOut);
      }

      function attachClientAutocomplete(inputEl, suggestBoxEl, lockedIdInputEl) {
        if (!inputEl || !suggestBoxEl) return;
        var activeIdx = -1;
        var currentMatches = [];

        function closeBox() {
          suggestBoxEl.style.display = "none";
          suggestBoxEl.innerHTML = "";
          activeIdx = -1;
          currentMatches = [];
        }

        function applyClient(c) {
          if (!c) return;
          inputEl.value = c.name;
          if (lockedIdInputEl) lockedIdInputEl.value = c.id;
          closeBox();
        }

        function highlightActive() {
          var items = suggestBoxEl.querySelectorAll(".v62-suggest-item");
          items.forEach(function(el, idx) {
            el.classList.toggle("is-active", idx === activeIdx);
            if (idx === activeIdx && el.scrollIntoView) {
              el.scrollIntoView({ block: "nearest" });
            }
          });
        }

        function renderMatches() {
          var raw = inputEl.value || "";
          var exact = findExactClientByName(raw);
          if (lockedIdInputEl) {
            lockedIdInputEl.value = exact ? exact.id : "";
          }
          var q = raw.trim();
          if (!q) {
            closeBox();
            return;
          }
          currentMatches = searchClients(q, 25);
          if (!currentMatches.length) {
            closeBox();
            return;
          }
          activeIdx = -1;
          suggestBoxEl.innerHTML = currentMatches.map(function(c, idx) {
            return '<div class="v62-suggest-item" data-idx="' + idx + '">' +
              '<span class="v62-suggest-name">' + escapeHtml(c.name) + '</span>' +
              '<span class="v62-suggest-id">ID ' + escapeHtml(c.id) + '</span>' +
            '</div>';
          }).join("");
          suggestBoxEl.style.display = "block";
        }

        inputEl.addEventListener("input", renderMatches);
        inputEl.addEventListener("focus", function() {
          if ((inputEl.value || "").trim()) renderMatches();
        });

        inputEl.addEventListener("keydown", function(ev) {
          if (suggestBoxEl.style.display !== "block" || !currentMatches.length) return;
          if (ev.key === "ArrowDown") {
            ev.preventDefault();
            activeIdx = (activeIdx + 1) % currentMatches.length;
            highlightActive();
          } else if (ev.key === "ArrowUp") {
            ev.preventDefault();
            activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
            highlightActive();
          } else if (ev.key === "Enter") {
            if (activeIdx >= 0 && currentMatches[activeIdx]) {
              ev.preventDefault();
              ev.stopPropagation();
              applyClient(currentMatches[activeIdx]);
            } else if (currentMatches.length === 1) {
              ev.preventDefault();
              ev.stopPropagation();
              applyClient(currentMatches[0]);
            }
          } else if (ev.key === "Escape") {
            ev.stopPropagation();
            closeBox();
          }
        });

        suggestBoxEl.addEventListener("mousedown", function(ev) {
          var item = ev.target && ev.target.closest ? ev.target.closest(".v62-suggest-item") : null;
          if (!item) return;
          ev.preventDefault();
          var idx = parseInt(item.getAttribute("data-idx"), 10);
          if (!isNaN(idx) && currentMatches[idx]) {
            applyClient(currentMatches[idx]);
          }
        });

        inputEl.addEventListener("blur", function() {
          setTimeout(function() {
            var exact = findExactClientByName(inputEl.value);
            if (exact && lockedIdInputEl) lockedIdInputEl.value = exact.id;
            closeBox();
          }, 150);
        });
      }

      attachClientAutocomplete(
        document.getElementById("modalClientInput"),
        document.getElementById("v62ClientSuggestBox"),
        document.getElementById("modalClientIdLocked")
      );
      attachClientAutocomplete(
        document.getElementById("editDrawerClient"),
        document.getElementById("v62EditClientSuggestBox"),
        document.getElementById("editDrawerClientIdLocked")
      );

      // -----------------------------------------------------------------------
      // B) CORES POR PAPEL / AGENTE:
      //    - Gerente / Gestor (Fábio)       -> Roxo   (#A855F7)
      //    - Parceiro Interno (Fin/TI/etc.) -> Azul   (#3B82F6)
      //    - Operador BackOffice            -> Verde  (#10B981)
      //    - Parceiro Externo (MoveMais)    -> Laranja (#F97316)
      // -----------------------------------------------------------------------
      var ROLE_STYLES_V68 = {
        MANAGER:  { color: "#A855F7", bg: "rgba(168, 85, 247, 0.15)", border: "rgba(168, 85, 247, 0.38)" },
        INTERNAL: { color: "#3B82F6", bg: "rgba(59, 130, 246, 0.15)", border: "rgba(59, 130, 246, 0.38)" },
        OPERATOR: { color: "#10B981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.38)" },
        EXTERNAL: { color: "#F97316", bg: "rgba(249, 115, 22, 0.15)", border: "rgba(249, 115, 22, 0.38)" }
      };

      function cleanOperatorName(rawName) {
        var cleaned = String(rawName || "").replace(/back\s*office/gi, "").replace(/[•\-–—|\/]+$/g, "").trim();
        return cleaned || (typeof getActiveOperator === "function" ? getActiveOperator() : "Operador");
      }

      function classifyAgentRoleV68(rawName) {
        var key = cleanOperatorName(rawName).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (!key) return "OPERATOR";
        if (/\b(fabio|gerente|gestor|diretor|aprovador)\b/.test(key)) return "MANAGER";
        if (/\b(movemais|move\s*mais|connectcar|conectcar|veloe|sem\s*parar|parceiro\s*externo)\b/.test(key)) return "EXTERNAL";
        if (/\b(financeiro|t\.i|ti|cadastro|control|faturamento|cobranca|juridico|comercial)\b/.test(key)) return "INTERNAL";
        return "OPERATOR";
      }

      function getOperatorStyle(rawName) {
        var role = classifyAgentRoleV68(rawName);
        return ROLE_STYLES_V68[role] || ROLE_STYLES_V68.OPERATOR;
      }

      function renderOperatorBadgeHtml(rawName) {
        var name = cleanOperatorName(rawName);
        var st = getOperatorStyle(name);
        return '<span class="op-color-badge-v61" style="color:' + st.color + ';background:' + st.bg + ';border:1px solid ' + st.border + ';">' + escapeHtml(name) + '</span>';
      }
      window.v61GetOperatorStyle = getOperatorStyle;
      window.v61CleanOperatorName = cleanOperatorName;

      // -----------------------------------------------------------------------
      // C) EFEITO VISUAL DE SUCESSO AO FINALIZAR CARD / ISENÇÃO
      // -----------------------------------------------------------------------
      window.v60PlaySuccessEffect = function(titleText, subText) {
        try {
          var prev = document.getElementById("v60SuccessFxOverlay");
          if (prev && prev.parentNode) prev.parentNode.removeChild(prev);

          var ov = document.createElement("div");
          ov.id = "v60SuccessFxOverlay";
          ov.className = "v60-success-fx-overlay";
          ov.innerHTML =
            '<div class="v60-success-fx-card">' +
              '<div class="v60-success-fx-icon-wrap">✓</div>' +
              '<div class="v60-success-fx-title">' + escapeHtml(titleText || "Card encerrado") + '</div>' +
              '<div class="v60-success-fx-sub">' + escapeHtml(subText || "Concluído com sucesso") + '</div>' +
            '</div>';
          document.body.appendChild(ov);
          setTimeout(function() {
            if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
          }, 1600);
        } catch (e) {}
      };

      var _origConfirmCompleteTicket = window.confirmCompleteTicket;
      if (typeof _origConfirmCompleteTicket === "function") {
        window.confirmCompleteTicket = function(e) {
          var prevStatus = activeSelectedTicket ? activeSelectedTicket.status : "";
          if (activeSelectedTicket) {
            var opClean = cleanOperatorName(activeSelectedTicket.operator || getActiveOperator());
            var stOp = getOperatorStyle(opClean);
            activeSelectedTicket.operator = opClean;
            activeSelectedTicket.operatorColor = stOp.color;
            var resMsgVal = (document.getElementById("completeResolutionMsg")?.value || "").trim();
            var sendChk = !!document.getElementById("completeSendEmailCheck")?.checked;
            if (sendChk && resMsgVal) {
              appendEmailLogToTicket(activeSelectedTicket, "E-mail de conclusão ao cliente", resMsgVal, opClean);
            }
          }
          _origConfirmCompleteTicket(e);
          if (prevStatus === "Em andamento" && activeSelectedTicket && activeSelectedTicket.status === "Concluído") {
            window.v60PlaySuccessEffect("Demanda finalizada", "Card encerrado");
          }
        };
      }

      // -----------------------------------------------------------------------
      // D) PROTEÇÃO CONTRA FECHAMENTO ACIDENTAL AO CLICAR E ARRASTAR P/ FORA
      // -----------------------------------------------------------------------
      function attachSafeOverlayDismiss(overlayId, closeFn) {
        var ov = document.getElementById(overlayId);
        if (!ov || ov.dataset.safeDismissBound === "1") return;
        ov.dataset.safeDismissBound = "1";
        var armedOnBackdrop = false;
        ov.addEventListener("mousedown", function(ev) {
          armedOnBackdrop = (ev.target === ov);
        }, true);
        ov.addEventListener("mouseup", function(ev) {
          if (armedOnBackdrop && ev.target === ov) closeFn();
          armedOnBackdrop = false;
        }, true);
      }

      attachSafeOverlayDismiss("modalOverlay", function() { closeModalDirect(null); });
      attachSafeOverlayDismiss("drawerOverlay", function() { closeDrawerDirect(); });
      attachSafeOverlayDismiss("partnerReturnModalOverlay", function() { closePartnerReturnModalDirect(); });
      attachSafeOverlayDismiss("completeModalOverlay", function() { closeCompleteModalDirect(); });
      attachSafeOverlayDismiss("scriptModalOverlay", function() { closeScriptModalDirect(); });

      // -----------------------------------------------------------------------
      // E) METADADOS DE ISENÇÃO, SINCRONIZAÇÃO DE APROVAÇÃO & TARIFAS
      // -----------------------------------------------------------------------
      function getExMetaMap() {
        try {
          var raw = localStorage.getItem(EX_META_KEY);
          return raw ? (JSON.parse(raw) || {}) : {};
        } catch (e) { return {}; }
      }
      function saveExMeta(ticketId, metaObj) {
        if (!ticketId) return;
        try {
          var m = getExMetaMap();
          m[ticketId] = Object.assign({}, m[ticketId] || {}, metaObj);
          localStorage.setItem(EX_META_KEY, JSON.stringify(m));
        } catch (e) {}
      }

      function formatExemptionTariffLabel(exType) {
        var u = String(exType || "").toUpperCase();
        if (u === "ADESAO") return "Tarifa adesão";
        if (u === "SEGUNDA_VIA") return "Tarifa segunda via";
        if (u === "MENSALIDADE") return "Tarifa mensalidade";
        return exType ? String(exType) : "Tarifa mensalidade";
      }

      // Atualiza rótulo dinâmico do Valor Unitário conforme Tipo de Isenção
      function syncDynamicUnitValueLabel() {
        var exType = (document.getElementById("v55ExType")?.value || "").toUpperCase();
        var lbl = document.getElementById("v62UnitValueLabel");
        if (!lbl) return;
        if (exType === "ADESAO") {
          lbl.textContent = "Valor de adesão (unitário) *";
        } else if (exType === "MENSALIDADE") {
          lbl.textContent = "Valor de mensalidade (unitário) *";
        } else if (exType === "SEGUNDA_VIA") {
          lbl.textContent = "Valor de segunda via (unitário) *";
        } else {
          lbl.textContent = "Valor unitário *";
        }
      }

      function syncExemptionTypeOptionsByProduct(productVal, preserveCurrent) {
        var exTypeSel = document.getElementById("v55ExType");
        if (!exTypeSel) return;
        var prev = preserveCurrent ? exTypeSel.value : "";
        var prodNorm = normalizeProduct(productVal || "PEDÁGIO");
        var opts = (prodNorm === "ABASTECIMENTO")
          ? [{ v: "SEGUNDA_VIA", l: "Tarifa segunda via" }]
          : [
              { v: "MENSALIDADE", l: "Tarifa mensalidade" },
              { v: "ADESAO",      l: "Tarifa adesão" }
            ];

        exTypeSel.innerHTML =
          '<option value="">Selecione...</option>' +
          opts.map(function(o) { return '<option value="' + o.v + '">' + o.l + '</option>'; }).join("");

        if (opts.length === 1) {
          exTypeSel.value = opts[0].v;
        } else if (prev && opts.some(function(o) { return o.v === prev; })) {
          exTypeSel.value = prev;
        } else {
          exTypeSel.value = "";
        }
        syncDynamicUnitValueLabel();
      }

      function formatNowBRStamp(optDate) {
        var now = optDate || new Date();
        return String(now.getDate()).padStart(2, "0") + "/" +
               String(now.getMonth() + 1).padStart(2, "0") + "/" +
               now.getFullYear() + " " +
               String(now.getHours()).padStart(2, "0") + ":" +
               String(now.getMinutes()).padStart(2, "0") + ":" +
               String(now.getSeconds()).padStart(2, "0");
      }

      function appendEmailLogToTicket(ticket, kindLabel, bodyPreview, operatorName) {
        if (!ticket) return;
        var opClean = cleanOperatorName(operatorName || ticket.operator || getActiveOperator());
        var logs = Array.isArray(ticket.emailHistoryLogs) ? ticket.emailHistoryLogs.slice() : [];
        logs.unshift({
          at: formatNowBRStamp(),
          atIso: new Date().toISOString(),
          operator: opClean,
          kind: kindLabel || "E-mail enviado",
          text: String(bodyPreview || "").trim()
        });
        ticket.emailHistoryLogs = logs;
        if (ticket.id) saveExMeta(ticket.id, { emailHistoryLogs: logs });
      }

      function isExemptionTitleGenerated(t) {
        if (!t) return false;
        if (t.status === "Concluído" || !!t.exemptConfirmed) return true;
        if (String(t.titleIssued || "").toUpperCase() === "SIM") return true;
        if (t.financeSentAt || t.approvalSentAt) return true;
        if (String(t.invoiceTitle || "").trim() !== "") return true;
        return false;
      }

      function applyExMetaToTicket(t) {
        if (!t || !t.id) return t;
        var m = getExMetaMap()[t.id];
        if (m) {
          Object.keys(m).forEach(function(k) {
            if (t[k] === undefined || t[k] === "" || (Array.isArray(m[k]) && !Array.isArray(t[k]))) {
              t[k] = m[k];
            }
          });
        }
        // Auto-preenche clientId pela base ativa caso esteja vazio e o nome bata com a base
        if (!t.clientId && t.client) {
          var matched = findExactClientByName(t.client);
          if (matched) t.clientId = matched.id;
        }
        if (t.operator) t.operator = cleanOperatorName(t.operator);
        if (t.emailSentBy) t.emailSentBy = cleanOperatorName(t.emailSentBy);
        if (t.solicitacao === "Isenção") {
          t.bitrixLink = "";
          t.autoEmailSubject = "";
        }
        return t;
      }

      if (Array.isArray(allTickets)) {
        allTickets.forEach(applyExMetaToTicket);
      }

      var _origMapRowBase = mapSheetRowToTicket;
      mapSheetRowToTicket = function(row) {
        var obj = _origMapRowBase(row);
        obj.exemptionType = String(row.exemptionType || obj.exemptionType || "").trim();
        obj.titleIssued = String(row.titleIssued || obj.titleIssued || "").trim();
        obj.unitValue = String(row.unitValue || obj.unitValue || "").trim();
        obj.qty = String(row.qty || obj.qty || "").trim();
        obj.value = String(row.value || obj.value || "").trim();
        obj.invoiceTitle = String(row.invoiceTitle || obj.invoiceTitle || "").trim();
        obj.titleDueDate = String(row.titleDueDate || obj.titleDueDate || "").trim();
        obj.clientId = String(row.clientId || obj.clientId || "").trim();
        obj.titleEmissionDate = String(row.titleEmissionDate || obj.titleEmissionDate || "").trim();
        obj.financeSentAt = String(row.financeSentAt || obj.financeSentAt || "").trim();
        obj.exemptConfirmed = !!(row.exemptConfirmed === true || row.exemptConfirmed === "true" || obj.exemptConfirmed);
        obj.clientThreadId = String(row.clientThreadId || obj.clientThreadId || "").trim();
        obj.financeThreadId = String(row.financeThreadId || obj.financeThreadId || "").trim();
        obj.approvalStatus = String(row.approvalStatus || obj.approvalStatus || "").trim();
        obj.approvalSentAt = String(row.approvalSentAt || obj.approvalSentAt || "").trim();
        obj.approvedAt = String(row.approvedAt || obj.approvedAt || "").trim();
        obj.approvedBy = String(row.approvedBy || obj.approvedBy || "").trim();
        obj.vpoCnpj = String(row.vpoCnpj || obj.vpoCnpj || "").trim();
        obj.vpoPlates = String(row.vpoPlates || obj.vpoPlates || "").trim();
        obj.vpoAttachmentName = String(row.vpoAttachmentName || obj.vpoAttachmentName || "").trim();
        obj.vpoStatus = String(row.vpoStatus || obj.vpoStatus || "").trim();
        obj.partnerThreadId = String(row.partnerThreadId || obj.partnerThreadId || "").trim();
        obj.contestSubtype = String(row.contestSubtype || obj.contestSubtype || "").trim();
        obj.foraTagJson = String(row.foraTagJson || obj.foraTagJson || "").trim();

        if (obj.id && (obj.approvalStatus || obj.financeSentAt || obj.exemptConfirmed || obj.vpoStatus || obj.vpoCnpj)) {
          var syncPatch = {};
          if (obj.approvalStatus) syncPatch.approvalStatus = obj.approvalStatus;
          if (obj.approvedBy) syncPatch.approvedBy = obj.approvedBy;
          if (obj.approvedAt) syncPatch.approvedAt = obj.approvedAt;
          if (obj.financeSentAt) syncPatch.financeSentAt = obj.financeSentAt;
          if (obj.exemptConfirmed) syncPatch.exemptConfirmed = true;
          if (obj.vpoCnpj) syncPatch.vpoCnpj = obj.vpoCnpj;
          if (obj.vpoPlates) syncPatch.vpoPlates = obj.vpoPlates;
          if (obj.vpoAttachmentName) syncPatch.vpoAttachmentName = obj.vpoAttachmentName;
          if (obj.vpoStatus) syncPatch.vpoStatus = obj.vpoStatus;
          if (obj.partnerThreadId) syncPatch.partnerThreadId = obj.partnerThreadId;
          saveExMeta(obj.id, syncPatch);
        }
        return applyExMetaToTicket(obj);
      };

      var _origIsSyncedV62 = isTicketSyncedWithSheet;
      isTicketSyncedWithSheet = function(sheetTicket, localTicket) {
        if (!_origIsSyncedV62(sheetTicket, localTicket)) return false;
        return normTextVal(sheetTicket.approvalStatus) === normTextVal(localTicket.approvalStatus) &&
               normTextVal(sheetTicket.financeSentAt) === normTextVal(localTicket.financeSentAt) &&
               normTextVal(sheetTicket.vpoStatus) === normTextVal(localTicket.vpoStatus) &&
               String(!!sheetTicket.exemptConfirmed) === String(!!localTicket.exemptConfirmed);
      };

      // Injeta webappUrl, CC, operador limpo e cor do operador nos POSTs
      var _origFetchV62 = window.fetch;
      window.fetch = function(url, opts) {
        try {
          if (opts && typeof opts.body === "string" && opts.body.indexOf('"ticket"') !== -1) {
            var parsed = JSON.parse(opts.body);
            if (parsed && typeof parsed === "object") {
              if (!parsed.cc) parsed.cc = CC_MANAGER;
              if (!parsed.webappUrl) parsed.webappUrl = GOOGLE_SCRIPT_URL;
              var tk = parsed.ticket || {};
              var opClean = cleanOperatorName(tk.emailSentBy || tk.operator || (typeof getActiveOperator === "function" ? getActiveOperator() : "Leandro"));
              var opStyle = getOperatorStyle(opClean);
              tk.operator = cleanOperatorName(tk.operator || opClean);
              tk.operatorColor = opStyle.color;
              tk.operatorLabel = opClean;
              tk.senderName = "TruckPag • " + opClean;
              parsed.operatorName = opClean;
              parsed.operatorColor = opStyle.color;
              parsed.operatorBadgeBg = opStyle.bg;
              parsed.operatorLabel = opClean;
              parsed.senderName = "TruckPag • " + opClean;
              parsed.hideBackoffice = true;
              parsed.ticket = tk;
              opts = Object.assign({}, opts, { body: JSON.stringify(parsed) });
            }
          }
        } catch (err) {}
        return _origFetchV62.call(this, url, opts);
      };

      // -----------------------------------------------------------------------
      // F) NAVEGADOR DE E-MAILS (< >) NO RESUMO & BOTÃO "+ E-MAIL" NA EDIÇÃO
      // -----------------------------------------------------------------------
      function parseEmailList(raw) {
        return String(raw || "").split(/[,;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
      }
      function isValidEmailList(raw) {
        var list = parseEmailList(raw);
        if (!list.length) return false;
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return list.every(function(em) { return re.test(em); });
      }

      function renderDrawerClientEmailStepper(rawEmails) {
        drawerClientEmailList = parseEmailList(rawEmails);
        drawerClientEmailIdx = 0;
        updateDrawerClientEmailView();
      }

      function updateDrawerClientEmailView() {
        var valEl = document.getElementById("drawerEmailVal");
        var cntEl = document.getElementById("drawerEmailCounterV60");
        var copyBtn = document.getElementById("btnCopyEmailSingleV60");
        var arrowsWrap = document.getElementById("drawerEmailArrowsV60");
        if (!valEl) return;

        if (drawerClientEmailList.length === 0) {
          valEl.textContent = "Não informado";
          valEl.title = "";
          if (cntEl) cntEl.style.display = "none";
          if (copyBtn) copyBtn.style.display = "inline-block";
          if (arrowsWrap) arrowsWrap.style.display = "none";
          return;
        }

        if (drawerClientEmailList.length === 1) {
          valEl.textContent = drawerClientEmailList[0];
          valEl.title = drawerClientEmailList[0];
          if (cntEl) cntEl.style.display = "none";
          if (copyBtn) copyBtn.style.display = "inline-block";
          if (arrowsWrap) arrowsWrap.style.display = "none";
          return;
        }

        if (drawerClientEmailIdx < 0) drawerClientEmailIdx = drawerClientEmailList.length - 1;
        if (drawerClientEmailIdx >= drawerClientEmailList.length) drawerClientEmailIdx = 0;
        var currentMail = drawerClientEmailList[drawerClientEmailIdx];
        valEl.textContent = currentMail;
        valEl.title = currentMail;
        if (cntEl) {
          cntEl.textContent = "(" + (drawerClientEmailIdx + 1) + "/" + drawerClientEmailList.length + ")";
          cntEl.style.display = "inline";
        }
        if (copyBtn) copyBtn.style.display = "none";
        if (arrowsWrap) arrowsWrap.style.display = "inline-flex";
      }

      window.v60StepDrawerEmail = function(delta) {
        if (drawerClientEmailList.length <= 1) return;
        drawerClientEmailIdx = (drawerClientEmailIdx + delta + drawerClientEmailList.length) % drawerClientEmailList.length;
        updateDrawerClientEmailView();
      };

      window.v60AppendCommaClientEmail = function() {
        var inp = document.getElementById("editDrawerClientEmail");
        if (!inp) return;
        var cur = inp.value.trim();
        if (!cur) { inp.focus(); return; }
        inp.value = !/,\s*$/.test(cur) ? (cur + ", ") : (cur + " ");
        inp.focus();
        var len = inp.value.length;
        try { inp.setSelectionRange(len, len); } catch (e) {}
      };

      // -----------------------------------------------------------------------
      // G) 3 KPIS NA TELA "FILA": EM ABERTO | ATRASADOS | VENCEM HOJE
      // -----------------------------------------------------------------------
      function getTicketTargetDateBR(t) {
        var isPendingEmission = (t.solicitacao === "Isenção" && !isExemptionTitleGenerated(t));
        if (isPendingEmission && t.titleEmissionDate) {
          return formatOnlyDateBR(t.titleEmissionDate);
        }
        var official = getOfficialDeadline(t);
        if (official) return formatOnlyDateBR(official);
        if (t.returnDate && t.returnDate !== "A definir") return formatOnlyDateBR(t.returnDate);
        if (t.titleDueDate) return formatOnlyDateBR(t.titleDueDate);
        return "";
      }

      function classifyOpenTicketDeadline(t, todayBR) {
        var target = getTicketTargetDateBR(t);
        if (!target || target === "A definir" || target.indexOf("/") === -1) return "none";
        if (target === todayBR) return "today";
        if (isManualReturnPastDue(target)) return "overdue";
        return "ontime";
      }

      window.toggleKpiFilterV60 = function(mode) {
        queueKpiFilterMode = (queueKpiFilterMode === mode) ? "" : mode;
        filterOnlyOverdue = false;
        renderAll();
      };

      var _origClearFilters = clearFilters;
      window.clearFilters = function() {
        queueKpiFilterMode = "";
        _origClearFilters();
      };

      var _origRenderAllBase = renderAll;
      window.renderAll = function() {
        filterOnlyOverdue = false;
        _origRenderAllBase();

        var monthVal = document.getElementById("filterMonthSelect") ? document.getElementById("filterMonthSelect").value : getCurrentMonthKey();
        var agent = document.getElementById("filterAgentSelect") ? document.getElementById("filterAgentSelect").value : "";
        var prod = document.getElementById("filterProductSelect") ? document.getElementById("filterProductSelect").value : "";
        var serv = document.getElementById("filterServiceSelect") ? document.getElementById("filterServiceSelect").value : "";
        var third = document.getElementById("filterThirdSelect") ? document.getElementById("filterThirdSelect").value : "";
        var search = document.getElementById("searchInput") ? (document.getElementById("searchInput").value || "").toLowerCase().trim() : "";

        var openFiltered = allTickets.map(applyExMetaToTicket).filter(function(t) {
          if (t.status !== "Em andamento") return false;
          var m = normalizeMes(t.mes);
          if (monthVal && m !== monthVal) return false;
          if (agent && t.operator !== agent) return false;
          if (prod && normalizeProduct(t.product) !== prod) return false;
          if (serv && getDisplaySolicitation(t) !== serv && t.solicitacao !== serv) return false;
          if (third && getTicketThird(t) !== third) return false;
          if (search) {
            var s = [t.client, t.clientId, t.contact, t.ipProtocol, t.solicitacao, getTicketThird(t), t.dafRede, t.description].join(" ").toLowerCase();
            if (s.indexOf(search) === -1) return false;
          }
          return true;
        });

        var todayBR = formatOnlyDateBR(new Date().toISOString().slice(0, 10));
        var overdueList = [];
        var dueTodayList = [];

        openFiltered.forEach(function(t) {
          var cls = classifyOpenTicketDeadline(t, todayBR);
          if (cls === "overdue") overdueList.push(t);
          else if (cls === "today") dueTodayList.push(t);
        });

        var elTotal = document.getElementById("kpiTotalOpen");
        var elOver  = document.getElementById("kpiOverdue");
        var elToday = document.getElementById("kpiDueToday");
        if (elTotal) elTotal.textContent = String(openFiltered.length);
        if (elOver)  elOver.textContent  = String(overdueList.length);
        if (elToday) elToday.textContent = String(dueTodayList.length);

        var boxOver  = document.getElementById("kpiOverdueBox");
        var subOver  = document.getElementById("kpiOverdueSub");
        var boxToday = document.getElementById("kpiDueTodayBox");
        var subToday = document.getElementById("kpiDueTodaySub");
        if (boxOver)  boxOver.classList.toggle("active-kpi", queueKpiFilterMode === "overdue");
        if (subOver)  subOver.textContent = (queueKpiFilterMode === "overdue") ? "Ativo" : "Filtrar";
        if (boxToday) boxToday.classList.toggle("active-kpi", queueKpiFilterMode === "today");
        if (subToday) subToday.textContent = (queueKpiFilterMode === "today") ? "Ativo" : "Filtrar";

        if (queueKpiFilterMode === "overdue" || queueKpiFilterMode === "today") {
          var subList = (queueKpiFilterMode === "overdue") ? overdueList : dueTodayList;
          function getColKey(tk) {
            var raw = String(getTicketThird(tk) || "").trim().toLowerCase();
            if (raw === "movemais" || raw === "move mais") return "MoveMais";
            if (raw === "t.i" || raw === "ti") return "T.I";
            if (raw === "financeiro") return "Financeiro";
            return "Outros";
          }
          var mm = subList.filter(function(x) { return getColKey(x) === "MoveMais"; });
          var ti = subList.filter(function(x) { return getColKey(x) === "T.I"; });
          var fn = subList.filter(function(x) { return getColKey(x) === "Financeiro"; });
          var ot = subList.filter(function(x) { return getColKey(x) === "Outros"; });

          if (document.getElementById("countColMoveMais")) document.getElementById("countColMoveMais").innerText = mm.length;
          if (document.getElementById("countColTI")) document.getElementById("countColTI").innerText = ti.length;
          if (document.getElementById("countColFinanceiro")) document.getElementById("countColFinanceiro").innerText = fn.length;
          if (document.getElementById("countColOutros")) document.getElementById("countColOutros").innerText = ot.length;

          var outWrap = document.getElementById("colWrapperOutros");
          var gridEl  = document.getElementById("openColumnsGrid");
          var hasOt = ot.length > 0;
          if (outWrap) outWrap.style.display = hasOt ? "flex" : "none";
          if (gridEl) gridEl.classList.toggle("has-four-cols", hasOt);

          renderPartnerCardsColumn("colCardsMoveMais", mm, false);
          renderPartnerCardsColumn("colCardsTI", ti, false);
          renderPartnerCardsColumn("colCardsFinanceiro", fn, false);
          if (hasOt) renderPartnerCardsColumn("colCardsOutros", ot, true);
        }
      };
      renderAll = window.renderAll;

      // -----------------------------------------------------------------------
      // H) HISTÓRICO DE OBSERVAÇÕES, CARIMBOS E E-MAILS EM ORDEM CRONOLÓGICA
      //    ESTRITA: ÚLTIMAS (MAIS RECENTES) NO TOPO, PRIMEIRAS ABAIXO!
      // -----------------------------------------------------------------------
      function parseAnyStampToMs(dateStr, fallbackYear) {
        if (!dateStr) return 0;
        var s = String(dateStr).trim();
        // ISO timestamp
        if (s.indexOf("T") !== -1) {
          var dIso = new Date(s);
          if (!isNaN(dIso.getTime())) return dIso.getTime();
        }
        // DD/MM/YYYY HH:MM
        var mFull = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
        if (mFull) {
          return new Date(
            parseInt(mFull[3], 10),
            parseInt(mFull[2], 10) - 1,
            parseInt(mFull[1], 10),
            parseInt(mFull[4] || "0", 10),
            parseInt(mFull[5] || "0", 10),
            0
          ).getTime();
        }
        // DD/MM HH:MM (sem ano -> usa ano do ticket ou ano atual)
        var mShort = s.match(/(\d{2})\/(\d{2})\s+(\d{2}):(\d{2})/);
        if (mShort) {
          var yr = fallbackYear || new Date().getFullYear();
          return new Date(
            yr,
            parseInt(mShort[2], 10) - 1,
            parseInt(mShort[1], 10),
            parseInt(mShort[3], 10),
            parseInt(mShort[4], 10),
            0
          ).getTime();
        }
        return 0;
      }

      window.v66SendQuickChatNote = function() {
        var inp = document.getElementById("v66QuickChatInput");
        if (!inp || !activeSelectedTicket) return;
        var txt = (inp.value || "").trim();
        if (!txt) return;
        var op = cleanOperatorName(getActiveOperator());
        var now = new Date();
        var stampStr = formatNowBRStamp();
        var newLine = "[" + stampStr + " - " + op + "]: " + txt;
        var cur = String(activeSelectedTicket.description || "").trim();
        activeSelectedTicket.description = cur ? (newLine + "\n\n" + cur) : newLine;
        activeSelectedTicket.updatedAt = now.toISOString();
        inp.value = "";

        allTickets = allTickets.map(function(x) { return x.id === activeSelectedTicket.id ? activeSelectedTicket : x; });
        saveStoredTickets();
        sendMutationToSheet("update", activeSelectedTicket, false);
        window.openDrawer(activeSelectedTicket, true);
        showToast("Anotação registrada.");
      };

      function compactTimeDisplayV66(str) {
        var s = String(str || "").trim();
        if (!s) return "";
        // Remove o ano (/2026) para manter o cabeçalho do chat limpo e legível
        return s.replace(/^(\d{2}\/\d{2})\/\d{4}(\s+\d{2}:\d{2})$/, "$1$2");
      }

      function classifyShortChatKindV66(rawLabel, authorName, bodyText) {
        var l = String(rawLabel || "").toLowerCase();
        var b = String(bodyText || "").toLowerCase();
        var a = String(authorName || "").toLowerCase();
        if (b.indexOf("card concluído") !== -1 || b.indexOf("card concluido") !== -1) return "Concluído ✓";
        if (b.indexOf("observação/pendência") !== -1 || b.indexOf("observacao/pendencia") !== -1) return "Observação";
        if (l.indexOf("retorno") !== -1) return "Retorno";
        if (b.indexOf("aprovação lida") !== -1 || b.indexOf("aprovando a isenção") !== -1) return "Aprovação";
        if (a.indexOf("movemais") !== -1 || a.indexOf("move mais") !== -1) return "Parceiro";
        if (b.indexOf("baixa lida") !== -1 || a.indexOf("financeiro") !== -1) return "Financeiro";
        if (l.indexOf("protocolo") !== -1 || l.indexOf("conclusão") !== -1 || l.indexOf("e-mail") !== -1 || l.indexOf("acionamento") !== -1 || l.indexOf("solicitação enviada") !== -1) return "E-mail";
        return "Nota";
      }

      function sanitizeChatBodyTextV68(rawText, ticket) {
        var txt = String(rawText || "").trim();
        if (!txt) return "";

        // 1) Oculta linha redundante de resumo de Tarifa/Título de Isenção (já exibida no cabeçalho do card)
        if (ticket && ticket.solicitacao === "Isenção") {
          if (/^tarifa\s+(segunda\s+via|mensalidade|ades[aã]o)\b/i.test(txt) && (/t[ií]tulo/i.test(txt) || /r\$/i.test(txt))) {
            return "";
          }
          if (/^solicita[cç][aã]o de isen[cç][aã]o enviada ao financeiro/i.test(txt)) {
            return "";
          }
        }

        // 2) Substitui e-mail bruto por "enviado para o cliente." e limpa "(email@...)" após "ao cliente"
        txt = txt.replace(/enviado\s+para\s+[^\s,;]+@[^\s,;)"]+(?:\s*[,;]\s*[^\s,;]+@[^\s,;)"]+)*\.?/gi, "enviado para o cliente.");
        txt = txt.replace(/ao\s+cliente\s*\([^)]*@[^)]*\)/gi, "ao cliente");
        txt = txt.replace(/\.\.+$/, ".");
        return txt;
      }

      function buildUnifiedObservationsHtml(t) {
        var entries = [];
        var seqCounter = 0;
        var startDtObj = parseDateBR(t.startDate);
        var baseYear = startDtObj ? startDtObj.getFullYear() : new Date().getFullYear();
        var baseStartMs = startDtObj ? startDtObj.getTime() : 0;
        var seenFingerprints = {};

        function addEntry(isEmail, rawKindLabel, displayTime, rawTsMs, operatorName, bodyText) {
          var cleanBody = sanitizeChatBodyTextV68(bodyText, t);
          if (!cleanBody) return;
          var minuteBucket = rawTsMs > 0 ? Math.floor(rawTsMs / 60000) : 0;
          var normKey = cleanBody.toLowerCase().replace(/\s+/g, " ").slice(0, 75);
          var fp = minuteBucket + "|" + normKey;
          if (seenFingerprints[fp]) return;
          seenFingerprints[fp] = true;

          var opClean = cleanOperatorName(operatorName || t.operator || "Operador");
          var shortKind = classifyShortChatKindV66(rawKindLabel, opClean, cleanBody);
          var isSuccessMsg = /card conclu[ií]do.*enviada automaticamente ao cliente|confirma[cç][aã]o de (isen[cç][aã]o|exce[cç][aã]o vpo) enviada/i.test(cleanBody);
          var isPartnerWarnMsg = /observa[cç][aã]o\/pend[eê]ncia|retido para tratativa do operador|recusa identificada/i.test(cleanBody);

          entries.push({
            isEmail: !!isEmail || shortKind !== "Nota",
            isSuccess: isSuccessMsg,
            isPartnerWarn: isPartnerWarnMsg,
            shortKind: shortKind,
            timeDisp: compactTimeDisplayV66(displayTime),
            operator: opClean,
            body: cleanBody,
            tsMs: rawTsMs || 0,
            seq: seqCounter++
          });
        }

        // 1) Carimbos, observações e leituras automáticas de e-mail salvas em description
        var rawDesc = String(t.description || "").trim();
        if (rawDesc) {
          var blocks = rawDesc.split(/\n{2,}|(?=\[\d{2}\/\d{2}(?:\/\d{4})?\s+\d{2}:\d{2}\s*-\s*[^\]]+\]:?)/g)
            .map(function(s) { return s.trim(); })
            .filter(Boolean);

          blocks.forEach(function(blk, idx) {
            var m = blk.match(/^\[(\d{2}\/\d{2}(?:\/\d{4})?\s+\d{2}:\d{2})\s*-\s*([^\]]+)\]:?\s*([\s\S]*)$/);
            if (m) {
              var stampTime = m[1];
              var rawWho = m[2];
              var isMailNote = /retorno|e-mail|email|automacao|automação|observa/i.test(rawWho);
              var opClean = cleanOperatorName(rawWho.split("•")[0]);
              var ms = parseAnyStampToMs(stampTime, baseYear);
              if (ms > 0) ms += Math.max(0, 50 - idx);
              var noteKind = /retorno/i.test(rawWho) ? "Retorno cliente" : (isMailNote ? "E-mail" : "Nota");
              addEntry(isMailNote, noteKind, stampTime, ms, opClean, m[3] || blk);
            } else {
              addEntry(false, "Nota", formatDateDisplay(t.startDate) || "", baseStartMs, t.operator, blk);
            }
          });
        }

        // 2) Logs de e-mail em emailHistoryLogs (ou fallback para cards antigos)
        if (Array.isArray(t.emailHistoryLogs) && t.emailHistoryLogs.length > 0) {
          t.emailHistoryLogs.forEach(function(lg, idx) {
            if (!lg) return;
            var ms = parseAnyStampToMs(lg.atIso || lg.at, baseYear);
            if (ms > 0) ms += Math.max(0, 40 - idx);
            addEntry(
              true,
              lg.kind || "E-mail",
              lg.at || (lg.atIso ? formatDateDisplay(lg.atIso) : ""),
              ms,
              lg.operator || t.emailSentBy || t.operator,
              lg.text || ""
            );
          });
        } else {
          if (t.resolutionMessage && t.status === "Concluído") {
            var endDisp = t.emailSentAt ? formatDateDisplay(t.emailSentAt) : (t.endDate || "");
            addEntry(true, "E-mail de conclusão", endDisp, parseAnyStampToMs(t.emailSentAt || t.endDate, baseYear), t.emailSentBy || t.operator, t.resolutionMessage);
          } else if (t.emailSentAt) {
            addEntry(true, "Protocolo enviado", formatDateDisplay(t.emailSentAt), parseAnyStampToMs(t.emailSentAt, baseYear), t.emailSentBy || t.operator, "Protocolo " + (t.ipProtocol || "-") + " enviado para o cliente.");
          }
          if ((t.partnerNotifiedAt) && t.solicitacao !== "Isenção") {
            addEntry(true, "Acionamento " + getTicketThird(t), formatDateDisplay(t.partnerNotifiedAt), parseAnyStampToMs(t.partnerNotifiedAt, baseYear), t.operator, "Solicitação encaminhada por e-mail para " + getTicketThird(t) + ".");
          }
        }

        // Ordenação cronológica estrita: últimas (mais recentes) no topo
        entries.sort(function(a, b) {
          if (b.tsMs !== a.tsMs) return b.tsMs - a.tsMs;
          return a.seq - b.seq;
        });

        var feedHtml = "";
        if (!entries.length) {
          feedHtml = '<div style="font-size:11.5px;color:var(--text-muted);padding:8px 2px;">Nenhuma observação ou e-mail registrado até o momento.</div>';
        } else {
          feedHtml = entries.map(function(en) {
            var st = getOperatorStyle(en.operator);
            var initial = String(en.operator || "•").charAt(0).toUpperCase();
            var bubbleCls = "v66-chat-bubble" +
              (en.isSuccess ? " is-success" : (en.isPartnerWarn ? " is-partner-warn" : (en.isEmail ? " is-mail" : "")));
            return (
              '<div class="v66-chat-row">' +
                '<div class="v66-chat-avatar" style="color:' + st.color + ';background:' + st.bg + ';border:1px solid ' + st.border + ';">' + escapeHtml(initial) + '</div>' +
                '<div class="' + bubbleCls + '">' +
                  '<div class="v66-chat-top">' +
                    '<span class="v66-chat-author">' +
                      '<span class="v66-chat-dot" style="background:' + st.color + ';"></span>' +
                      escapeHtml(en.operator) +
                      '<span class="v66-chat-kind">' + escapeHtml(en.shortKind) + '</span>' +
                    '</span>' +
                    '<span class="v66-chat-time">' + escapeHtml(en.timeDisp) + '</span>' +
                  '</div>' +
                  '<div class="v66-chat-text">' + escapeHtml(en.body) + '</div>' +
                '</div>' +
              '</div>'
            );
          }).join("");
        }

        return (
          '<div class="v66-chat-card" id="v61UnifiedObsBox">' +
            '<div class="v66-chat-head">' +
              '<div class="detail-cell-label">Histórico & Conversa do Card</div>' +
              '<span class="v66-chat-count">' + entries.length + ' registro(s)</span>' +
            '</div>' +
            '<div class="v66-chat-quickbar">' +
              '<input type="text" id="v66QuickChatInput" placeholder="Escrever anotação rápida... (Enter para registrar)" onkeydown="if(event.key===\'Enter\'){event.preventDefault();window.v66SendQuickChatNote();}" />' +
              '<button type="button" class="btn-stamp" onclick="window.v66SendQuickChatNote()">Registrar</button>' +
            '</div>' +
            '<div class="v66-chat-feed">' + feedHtml + '</div>' +
          '</div>'
        );
      }

      // -----------------------------------------------------------------------
      // I) DRAWER LATERAL V62
      // -----------------------------------------------------------------------
      function getExemptionWorkflowStage(t) {
        if (t.status === "Concluído" || t.exemptConfirmed || String(t.approvalStatus || "").toUpperCase() === "COMPLETED") {
          return "COMPLETED";
        }
        if (!isExemptionTitleGenerated(t)) return "WAITING_TITLE";
        var st = String(t.approvalStatus || "").toUpperCase();
        if (st === "REJECTED") return "REJECTED";
        if (st === "APPROVED" || st === "WAITING_FINANCE_REPLY") {
          return "APPROVED_IN_FINANCE";
        }
        return "WAITING_APPROVAL";
      }

      function getVpoWorkflowStage(t) {
        if (t.status === "Concluído" || String(t.vpoStatus || "").toUpperCase() === "COMPLETED") {
          return "COMPLETED";
        }
        if (String(t.vpoStatus || "").toUpperCase() === "NEEDS_OPERATOR_ACTION") {
          return "NEEDS_OPERATOR_ACTION";
        }
        return "WAITING_PARTNER";
      }

      function renderApprovalBadgeHtml(t) {
        if (t.solicitacao === "Exceção VPO") {
          var vStg = getVpoWorkflowStage(t);
          if (vStg === "COMPLETED") return '<span class="v62-approval-pill approved">✓ Exceção VPO concluída</span>';
          if (vStg === "NEEDS_OPERATOR_ACTION") return '<span class="v62-approval-pill rejected" style="color:#F97316;border-color:rgba(249,115,22,0.45);background:rgba(249,115,22,0.14);">⚠ Pendente retorno do operador</span>';
          return '<span class="v62-approval-pill pending">⏳ Em tratativa • MoveMais</span>';
        }
        if (t.solicitacao !== "Isenção") return "";
        var stg = getExemptionWorkflowStage(t);
        if (stg === "COMPLETED") return '<span class="v62-approval-pill approved">✓ Isenção aplicada</span>';
        if (stg === "REJECTED")  return '<span class="v62-approval-pill rejected">✕ Recusada no e-mail</span>';
        if (stg === "APPROVED_IN_FINANCE") {
          return '<span class="v62-approval-pill approved">✓ Aprovada / No Financeiro</span>';
        }
        if (stg === "WAITING_APPROVAL") {
          return '<span class="v62-approval-pill pending">⏳ Aguardando aprovação</span>';
        }
        return '<span class="v62-approval-pill pending">⏳ Aguarda geração do título</span>';
      }

      window.v68CopyVpoPlates = function() {
        if (!activeSelectedTicket || !activeSelectedTicket.vpoPlates) return;
        navigator.clipboard.writeText(String(activeSelectedTicket.vpoPlates)).then(function() {
          showToast("Placas copiadas!");
        });
      };

      function buildVpoPipelineHtml(t) {
        var stg = getVpoWorkflowStage(t);
        var sentDisp = formatDateDisplay(t.partnerNotifiedAt || t.startDate || "");
        if (sentDisp === "-") sentDisp = "";
        var updDisp = formatDateDisplay(t.updatedAt || "");
        if (updDisp === "-") updDisp = "";
        var endDisp = formatDateDisplay(t.endDate || "");
        if (endDisp === "-") endDisp = "";

        var s1Done = true;
        var s2Done = (stg === "COMPLETED");
        var s2Warn = (stg === "NEEDS_OPERATOR_ACTION");
        var s2Act  = (stg === "WAITING_PARTNER");
        var s3Done = (stg === "COMPLETED");

        return (
          '<div class="v64-pipeline-card">' +
            '<div class="v64-pipeline-head">' +
              '<div class="detail-cell-label" style="color:var(--tp-green);">Leitura Automática • Exceção VPO (MoveMais)</div>' +
              (t.status === "Em andamento"
                ? '<button type="button" class="btn-stamp" onclick="window.v64RefreshEmailsNow()" title="Ler respostas novas da MoveMais no Gmail">↻ Ler Gmail agora</button>'
                : '') +
            '</div>' +
            '<div class="v64-pipeline-steps">' +
              '<div class="v64-pstep ' + (s1Done ? 'is-done' : '') + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">✓ 1. Solicitação enviada à MoveMais</span>' +
                  '<span class="v64-pstep-sub">Enviada com CNPJ, placas' + (t.vpoAttachmentName ? (' e anexo (' + escapeHtml(t.vpoAttachmentName) + ')') : '') + ' • Cliente avisado que está em tratativa</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(sentDisp || "-") + '</span>' +
              '</div>' +
              '<div class="v64-pstep ' + (s2Done ? 'is-done' : (s2Warn ? 'is-rejected' : (s2Act ? 'is-active' : ''))) + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">' + (s2Done ? '✓ ' : (s2Warn ? '⚠ ' : '')) + '2. Retorno da MoveMais no e-mail</span>' +
                  '<span class="v64-pstep-sub">' +
                    (s2Done
                      ? 'MoveMais retornou com sucesso (100% procedente)'
                      : (s2Warn
                          ? 'MoveMais retornou com observação/pendência • Verifique a mensagem no histórico abaixo'
                          : 'Aguardando resposta da MoveMais no fio do e-mail')) +
                  '</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(s2Done ? endDisp : (s2Warn ? updDisp : "Aguardando")) + '</span>' +
              '</div>' +
              '<div class="v64-pstep ' + (s3Done ? 'is-done' : (s2Warn ? 'is-active' : '')) + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">' + (s3Done ? '✓ ' : '') + '3. Retorno ao cliente & Encerramento</span>' +
                  '<span class="v64-pstep-sub">' +
                    (s3Done
                      ? 'Cliente notificado automaticamente e card encerrado'
                      : (s2Warn
                          ? 'E-mail automático retido • Pendente retorno manual do operador'
                          : 'Disparo e encerramento automáticos caso MoveMais confirme 100% de sucesso')) +
                  '</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(s3Done ? endDisp : (s2Warn ? "Pendente operador" : "-")) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }

      function buildExemptionPipelineHtml(t) {
        var stg = getExemptionWorkflowStage(t);
        var sentAtDisp = formatDateDisplay(t.approvalSentAt || t.financeSentAt || t.partnerNotifiedAt || "");
        if (sentAtDisp === "-") sentAtDisp = "";
        var apprAtDisp = formatDateDisplay(t.approvedAt || "");
        if (apprAtDisp === "-") apprAtDisp = "";
        var doneAtDisp = formatDateDisplay(t.endDate || "");
        if (doneAtDisp === "-") doneAtDisp = "";

        var s1Done = (stg !== "WAITING_TITLE");
        var s2Done = (stg === "APPROVED_IN_FINANCE" || stg === "COMPLETED");
        var s2Rej  = (stg === "REJECTED");
        var s2Act  = (stg === "WAITING_APPROVAL");
        var s3Done = (stg === "COMPLETED");
        var s3Act  = (stg === "APPROVED_IN_FINANCE");

        return (
          '<div class="v64-pipeline-card">' +
            '<div class="v64-pipeline-head">' +
              '<div class="detail-cell-label" style="color:var(--tp-green);">Leitura Automática do E-mail de Isenção</div>' +
              (t.status === "Em andamento"
                ? '<button type="button" class="btn-stamp" onclick="window.v64RefreshEmailsNow()" title="Ler respostas novas de aprovação e baixa no Gmail">↻ Ler Gmail agora</button>'
                : '') +
            '</div>' +
            '<div class="v64-pipeline-steps">' +
              '<div class="v64-pstep ' + (s1Done ? 'is-done' : 'is-active') + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">' + (s1Done ? '✓ ' : '') + '1. Solicitação enviada ao Financeiro e Gestor</span>' +
                  '<span class="v64-pstep-sub">' + (s1Done ? 'E-mail disparado para aprovação e aplicação do desconto' : 'Informe o número do título gerado para enviar o e-mail') + '</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(sentAtDisp || "Pendente") + '</span>' +
              '</div>' +

              '<div class="v64-pstep ' + (s2Done ? 'is-done' : (s2Rej ? 'is-rejected' : (s2Act ? 'is-active' : ''))) + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">' + (s2Done ? '✓ ' : (s2Rej ? '✕ ' : '')) + '2. Leitura de aprovação ("De acordo" / "Aprovado")</span>' +
                  '<span class="v64-pstep-sub">' + (s2Done ? ('Aprovação lida no e-mail (' + escapeHtml(t.approvedBy || 'Fábio Oliveira') + ')') : (s2Rej ? 'Recusa identificada no fio do e-mail' : 'Aguardando resposta manual de aprovação no e-mail')) + '</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(apprAtDisp || (s2Act ? "Aguardando" : "-")) + '</span>' +
              '</div>' +

              '<div class="v64-pstep ' + (s3Done ? 'is-done' : (s3Act ? 'is-active' : '')) + '">' +
                '<div class="v64-pstep-left">' +
                  '<span class="v64-pstep-title">' + (s3Done ? '✓ ' : '') + '3. Leitura de "Isenção aplicada" & Retorno ao cliente</span>' +
                  '<span class="v64-pstep-sub">' + (s3Done ? 'Baixa lida no e-mail • Card finalizado e cliente notificado automaticamente' : (s3Act ? 'Aguardando resposta manual "Isenção aplicada" do Financeiro no e-mail' : 'Aguardando aprovação prévia')) + '</span>' +
                '</div>' +
                '<span class="v64-pstep-time">' + escapeHtml(doneAtDisp || (s3Act ? "Aguardando" : "-")) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }

      var _origOpenDrawerBase = openDrawer;
      window.openDrawer = function(ticket, keepViewMode) {
        if (!ticket) return;
        var found = allTickets.find(function(x) { return String(x.id).trim() === String(ticket.id).trim(); }) || ticket;
        var t = applyExMetaToTicket(found);
        activeSelectedTicket = t;

        var editForm = document.getElementById("drawerEditForm");
        if (editForm) editForm.style.display = "none";
        var tabsNav = document.querySelector(".drawer-tabs-nav-v44");
        if (tabsNav) {
          tabsNav.style.display = "grid";
          tabsNav.classList.add("two-tabs-v55");
        }

        try {
          _origOpenDrawerBase(t, true);
        } catch (err) {
          console.warn("Aviso interno no drawer:", err);
        }
        if (!keepViewMode) switchDrawerTabV44("resumo");

        var protoBadge = document.getElementById("drawerProtoBadge");
        if (protoBadge) {
          if (t.ipProtocol) {
            protoBadge.style.display = "inline-flex";
            protoBadge.textContent = String(t.ipProtocol) + " ❐";
          } else {
            protoBadge.style.display = "none";
          }
        }

        var btnEdit = document.getElementById("btnToggleEdit");
        if (btnEdit) btnEdit.textContent = "Editar";
        var btnReopen = document.getElementById("btnReopenTicket");
        if (btnReopen) btnReopen.textContent = "Reverter";
        var btnPR = document.getElementById("btnPartnerReturnTicket");
        if (btnPR) btnPR.textContent = "Retorno cliente";

        var commsReturnWrap = document.getElementById("drawerCommsReturnWrap");
        if (commsReturnWrap) {
          commsReturnWrap.style.display = (t.status === "Em andamento") ? "flex" : "none";
        }

        var audB = document.getElementById("drawerAuditSentBy");
        if (audB) {
          audB.innerHTML = renderOperatorBadgeHtml(t.emailSentBy || t.operator || "-");
        }

        var drawerContent = document.querySelector("#drawerOverlay .drawer-content");
        if (drawerContent) drawerContent.classList.add("drawer-wide-v52");

        var histTab = document.getElementById("btnDrawerTabHistory");
        if (histTab) histTab.style.display = "none";
        var histPane = document.getElementById("drawerTabPaneHistory");
        if (histPane) { histPane.style.display = "none"; histPane.classList.remove("active"); }

        var bitrixCell = document.getElementById("drawerBitrixCell");
        if (bitrixCell) {
          var isHttpUrl = /^https?:\/\//i.test(String(t.bitrixLink || "").trim());
          if (t.solicitacao === "Isenção" || !isHttpUrl) {
            bitrixCell.style.display = "none";
          } else {
            var bitrixLabel = document.getElementById("drawerBitrixLabel");
            if (bitrixLabel) bitrixLabel.textContent = "Card Bitrix";
          }
        }

        renderDrawerClientEmailStepper(t.clientEmail || "");

        var approvalPillHtml = renderApprovalBadgeHtml(t);
        var idChipHtml = t.clientId
          ? '<span class="drawer-meta-chip-v52">ID Cliente: <strong style="font-family:var(--font-mono);">' + escapeHtml(t.clientId) + '</strong></span>'
          : "";

        var badges = document.querySelector("#drawerOverlay .drawer-meta-badges, #drawerOverlay .drawer-meta-pills-v52");
        if (badges) {
          badges.className = "drawer-meta-pills-v52";
          badges.innerHTML =
            idChipHtml +
            '<span class="drawer-meta-chip-v52">Produto: <strong id="drawerProductBadge">' + escapeHtml(normalizeProduct(t.product)) + '</strong></span>' +
            '<span class="drawer-meta-chip-v52">Solicitação: <strong id="drawerSolicitationBadge">' + escapeHtml(getDisplaySolicitation(t)) + '</strong></span>' +
            '<span class="drawer-meta-chip-v52">Parceiro: <span id="drawerHeaderPartnerBadge">' + renderOperatorBadgeHtml(getTicketThird(t)) + '</span></span>' +
            '<span class="drawer-meta-chip-v52">Operador: <span id="drawerHeaderAgentBadge">' + renderOperatorBadgeHtml(t.operator || "-") + '</span></span>' +
            approvalPillHtml;
        }

        var agentValEl = document.getElementById("drawerAgentVal");
        if (agentValEl) {
          agentValEl.innerHTML = renderOperatorBadgeHtml(t.operator || "-");
        }

        var detailGrid = document.getElementById("drawerDetailGrid");
        var resumoPane = document.getElementById("drawerTabPaneResumo");
        var exPanel = document.getElementById("v55DrawerExemptionPanel");
        if (resumoPane && !exPanel) {
          exPanel = document.createElement("div");
          exPanel.id = "v55DrawerExemptionPanel";
          resumoPane.appendChild(exPanel);
        }

        var legacyDescCell = document.getElementById("drawerDescVal") ? document.getElementById("drawerDescVal").closest(".detail-cell") : null;
        if (legacyDescCell) legacyDescCell.style.display = "none";
        var legacyResCell = document.getElementById("drawerResolutionCellV44");
        if (legacyResCell) legacyResCell.style.display = "none";

        var obsContainer = document.getElementById("v61ResumoObsContainer");
        if (resumoPane && !obsContainer) {
          obsContainer = document.createElement("div");
          obsContainer.id = "v61ResumoObsContainer";
          resumoPane.appendChild(obsContainer);
        }
        if (obsContainer) {
          obsContainer.innerHTML = buildUnifiedObservationsHtml(t);
          obsContainer.style.display = "block";
        }

        var btnComplete = document.getElementById("btnCompleteTicket");

        if (t.solicitacao === "Isenção") {
          if (detailGrid) detailGrid.style.display = "none";

          var isOpen = (t.status === "Em andamento");
          var titleGenerated = isExemptionTitleGenerated(t);

          if (btnComplete) {
            if (isOpen && titleGenerated) {
              btnComplete.style.display = "inline-flex";
              btnComplete.textContent = "Isenção aplicada • Encerrar card";
              btnComplete.onclick = function() { window.v55CompleteExemption(); };
            } else {
              btnComplete.style.display = "none";
            }
          }

          if (exPanel) {
            var tariffName = formatExemptionTariffLabel(t.exemptionType);
            var isPendingTitle = (isOpen && !titleGenerated);
            var valDetail = t.unitValue
              ? (escapeHtml(t.unitValue) + " × " + escapeHtml(t.qty || "1") + " = " + escapeHtml(t.value || "-"))
              : escapeHtml(t.value || "-");

            var htmlParts = [];
            htmlParts.push(
              '<div class="exemption-summary-grid-v55">' +
                '<div class="detail-cell"><div class="detail-cell-label">Tipo</div><div class="detail-cell-val">' + escapeHtml(tariffName) + ' (' + escapeHtml(t.qty || "1") + 'x)</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Valor Total</div><div class="detail-cell-val" style="color:var(--text-main);" title="' + valDetail + '">' + escapeHtml(t.value || "-") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">' + (isPendingTitle ? "Emissão" : "Vencimento") + '</div><div class="detail-cell-val">' + escapeHtml(isPendingTitle ? (t.titleEmissionDate || t.returnDate || "-") : (t.titleDueDate || t.returnDate || "-")) + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Número do Título</div><div class="detail-cell-val">' + escapeHtml(t.invoiceTitle || "Não gerado") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">ID Cliente</div><div class="detail-cell-val" style="font-family:var(--font-mono);">' + escapeHtml(t.clientId || "-") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Protocolo</div><div class="detail-cell-val" style="font-family:var(--font-mono);">' + escapeHtml(t.ipProtocol || "-") + '</div></div>' +
              '</div>'
            );

            if (isPendingTitle) {
              htmlParts.push(
                '<div class="exemption-confirm-banner-v52">' +
                  '<div style="flex:1;min-width:220px;">' +
                    '<strong style="font-size:12px;">Informar título gerado & enviar</strong>' +
                    '<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Emissão prevista: <strong>' + escapeHtml(t.titleEmissionDate || t.returnDate || "-") + '</strong>. Digite apenas o número do título para disparar ao Financeiro (c/ Gestor em cópia):</div>' +
                    '<div style="margin-top:8px;max-width:260px;">' +
                      '<input class="edit-input" type="text" id="v55DrawerTitleNum" placeholder="Número do título *" value="' + escapeHtml(t.invoiceTitle || "") + '" />' +
                    '</div>' +
                  '</div>' +
                  '<button type="button" class="btn-action primary" onclick="window.v55ConfirmFinanceSend()">Enviar</button>' +
                '</div>'
              );
            }

            htmlParts.push(buildExemptionPipelineHtml(t));
            exPanel.innerHTML = htmlParts.join("");
            exPanel.style.display = "flex";
            exPanel.style.flexDirection = "column";
            exPanel.style.gap = "10px";
          }
        } else if (t.solicitacao === "Exceção VPO") {
          if (detailGrid) detailGrid.style.display = "none";
          if (btnComplete) {
            btnComplete.textContent = "Finalizar";
            btnComplete.onclick = function() { openCompleteModal(); };
            btnComplete.style.display = (t.status === "Em andamento") ? "inline-flex" : "none";
          }
          if (exPanel) {
            var platesArr = String(t.vpoPlates || "").split(/[,;\n]+/).map(function(s) { return s.trim(); }).filter(Boolean);
            var platesCountTxt = platesArr.length ? (platesArr.length + " placa(s)") : (t.vpoAttachmentName ? "Na planilha anexa" : "-");
            var vpoParts = [];

            if (t.status === "Em andamento" && getVpoWorkflowStage(t) === "NEEDS_OPERATOR_ACTION") {
              vpoParts.push(
                '<div class="v68-vpo-alert-banner">' +
                  '<div style="flex:1;min-width:210px;">' +
                    '<strong style="font-size:12px;color:#F97316;">⚠ MoveMais retornou com observação / solicitação de dados</strong>' +
                    '<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">O retorno automático ao cliente não foi enviado. Confira a mensagem da MoveMais no histórico abaixo e envie o posicionamento ao cliente.</div>' +
                  '</div>' +
                  '<button type="button" class="btn-action primary" onclick="openPartnerReturnModal()">Responder ao cliente</button>' +
                '</div>'
              );
            }

            vpoParts.push(
              '<div class="exemption-summary-grid-v55">' +
                '<div class="detail-cell"><div class="detail-cell-label">CNPJ ANTT</div><div class="detail-cell-val" style="font-family:var(--font-mono);">' + escapeHtml(t.vpoCnpj || "-") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Qtd. Placas</div><div class="detail-cell-val">' + escapeHtml(platesCountTxt) + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Planilha / Anexo</div><div class="detail-cell-val" title="' + escapeHtml(t.vpoAttachmentName || "") + '">' + escapeHtml(t.vpoAttachmentName || "Sem anexo") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">ID Cliente</div><div class="detail-cell-val" style="font-family:var(--font-mono);">' + escapeHtml(t.clientId || "-") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Protocolo</div><div class="detail-cell-val" style="font-family:var(--font-mono);">' + escapeHtml(t.ipProtocol || "-") + '</div></div>' +
                '<div class="detail-cell"><div class="detail-cell-label">Parceiro</div><div class="detail-cell-val">' + renderOperatorBadgeHtml("MoveMais") + '</div></div>' +
              '</div>'
            );

            if (platesArr.length > 0) {
              vpoParts.push(
                '<div class="detail-cell full">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                    '<div class="detail-cell-label">Placas Solicitadas (' + platesArr.length + ')</div>' +
                    '<button type="button" class="btn-stamp" onclick="window.v68CopyVpoPlates()">Copiar placas</button>' +
                  '</div>' +
                  '<div style="font-family:var(--font-mono);font-size:11.5px;color:var(--text-main);line-height:1.5;word-break:break-word;">' + escapeHtml(platesArr.join(", ")) + '</div>' +
                '</div>'
              );
            }

            vpoParts.push(buildVpoPipelineHtml(t));
            exPanel.innerHTML = vpoParts.join("");
            exPanel.style.display = "flex";
            exPanel.style.flexDirection = "column";
            exPanel.style.gap = "10px";
          }
        } else {
          if (exPanel) exPanel.style.display = "none";
          if (detailGrid) detailGrid.style.display = "grid";
          if (btnComplete) {
            btnComplete.textContent = "Finalizar";
            btnComplete.onclick = function() { openCompleteModal(); };
            btnComplete.style.display = (t.status === "Em andamento") ? "inline-flex" : "none";
          }
        }

        if (resumoPane && obsContainer && obsContainer.parentElement === resumoPane) {
          resumoPane.appendChild(obsContainer);
        }

        var drawerOv = document.getElementById("drawerOverlay");
        if (drawerOv) drawerOv.style.display = "flex";
      };
      openDrawer = window.openDrawer;

      var _origToggleEditV62 = toggleEditDrawerForm;
      window.toggleEditDrawerForm = function() {
        _origToggleEditV62();
        var editForm = document.getElementById("drawerEditForm");
        var isEditing = !!(editForm && editForm.style.display === "flex");
        var exPanel = document.getElementById("v55DrawerExemptionPanel");
        if (exPanel && activeSelectedTicket && (activeSelectedTicket.solicitacao === "Isenção" || activeSelectedTicket.solicitacao === "Exceção VPO")) {
          exPanel.style.display = isEditing ? "none" : "flex";
        }
        var obsContainer = document.getElementById("v61ResumoObsContainer");
        if (obsContainer) {
          obsContainer.style.display = isEditing ? "none" : "block";
        }
        if (isEditing && activeSelectedTicket) {
          var editIdLocked = document.getElementById("editDrawerClientIdLocked");
          if (editIdLocked) editIdLocked.value = activeSelectedTicket.clientId || "";
          var editTercSel = document.getElementById("editDrawerTerceiro");
          if (editTercSel) {
            if (activeSelectedTicket.solicitacao === "Isenção") {
              editTercSel.value = "Financeiro";
              editTercSel.disabled = true;
            } else if (activeSelectedTicket.solicitacao === "Exceção VPO") {
              editTercSel.value = "MoveMais";
              editTercSel.disabled = true;
            } else {
              editTercSel.disabled = false;
            }
          }
        }
        var btnEdit = document.getElementById("btnToggleEdit");
        if (btnEdit) btnEdit.textContent = isEditing ? "Cancelar edição" : "Editar";
      };
      toggleEditDrawerForm = window.toggleEditDrawerForm;

      document.addEventListener("click", function(ev) {
        var cardEl = ev.target && ev.target.closest ? ev.target.closest(".progress-card[data-ticket-id]") : null;
        if (!cardEl) return;
        ev.preventDefault();
        var tid = cardEl.getAttribute("data-ticket-id");
        var found = allTickets.find(function(x) { return String(x.id).trim() === String(tid).trim(); });
        if (found) window.openDrawer(found, false);
      });

      // -----------------------------------------------------------------------
      // J) CARDS DA FILA: PROTOCOLO SUTIL + OPERADOR COLORIDO + STATUS APROVAÇÃO
      // -----------------------------------------------------------------------
      var _origRenderColBase = renderPartnerCardsColumn;
      renderPartnerCardsColumn = function(containerId, list, showSubPartnerTag) {
        var enrichedList = (list || []).map(applyExMetaToTicket);
        var todayStr = formatOnlyDateBR(new Date().toISOString().slice(0, 10));

        _origRenderColBase(containerId, enrichedList, showSubPartnerTag);
        var container = document.getElementById(containerId);
        if (!container || !enrichedList.length) return;

        var sorted = enrichedList.slice().sort(function(a, b) {
          var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
          var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
          return openSortMode === "newest" ? tb - ta : ta - tb;
        });

        var cards = container.querySelectorAll(".progress-card");
        cards.forEach(function(card, idx) {
          var t = sorted[idx];
          if (!t) return;

          card.setAttribute("data-ticket-id", t.id);
          card.onclick = function(ev) {
            if (ev) ev.preventDefault();
            window.openDrawer(t, false);
          };

          var dot = card.querySelector(".card-priority-dot");
          if (dot) dot.style.display = "none";

          var protoEl = card.querySelector(".tag-proto-v43");
          if (protoEl && t.ipProtocol) {
            protoEl.textContent = String(t.ipProtocol).trim();
          }

          var agentPill = card.querySelector(".card-agent-pill");
          if (agentPill && t.operator) {
            var opClean = cleanOperatorName(t.operator);
            var st = getOperatorStyle(opClean);
            agentPill.textContent = opClean;
            agentPill.style.color = st.color;
            agentPill.style.borderColor = st.border;
            agentPill.style.background = st.bg;
          }

          var isPendingEmission = (t.solicitacao === "Isenção" && !isExemptionTitleGenerated(t));
          var targetDate = formatOnlyDateBR(
            (isPendingEmission ? t.titleEmissionDate : "") ||
            getOfficialDeadline(t) ||
            t.returnDate ||
            ""
          );
          var isToday = !!(targetDate && targetDate === todayStr);

          var strip = card.querySelector(".card-official-strip, .card-no-official-note");
          if (strip && t.solicitacao === "Exceção VPO") {
            var vpoStg = getVpoWorkflowStage(t);
            var isVpoWarn = (vpoStg === "NEEDS_OPERATOR_ACTION");
            var vpoRightTxt = isVpoWarn ? "⚠ Observação • Pendente operador" : "Em tratativa • MoveMais";
            var vpoRightCol = isVpoWarn ? "#F97316" : "var(--status-warn)";
            strip.innerHTML =
              '<span class="card-official-label">CNPJ: <strong>' + escapeHtml(t.vpoCnpj || "-") + '</strong></span>' +
              '<span style="font-size:10px;font-weight:700;color:' + vpoRightCol + ';">' + vpoRightTxt + '</span>';
          } else if (strip && t.solicitacao === "Isenção") {
            strip.classList.remove("card-finance-return");
            var labelPrefix = isPendingEmission ? "Emissão: " : (t.titleDueDate ? "Vencimento: " : "Retorno: ");
            var wfStage = getExemptionWorkflowStage(t);
            var statusRight = isPendingEmission
              ? (isToday ? "Hoje • Enviar" : "Aguarda título")
              : (wfStage === "REJECTED"
                  ? "Recusada"
                  : (wfStage === "APPROVED_IN_FINANCE"
                      ? "Aprovada / No Financeiro"
                      : "Aguardando aprovação"));
            var statusColor = wfStage === "REJECTED"
              ? "var(--status-danger)"
              : (wfStage === "APPROVED_IN_FINANCE"
                  ? "var(--tp-green)"
                  : "var(--status-warn)");
            strip.innerHTML =
              '<span class="card-official-label">' + labelPrefix + '<strong>' + escapeHtml(targetDate || "A definir") + '</strong></span>' +
              '<span style="font-size:10px;font-weight:700;color:' + statusColor + ';">' + statusRight + '</span>';
          }
        });
      };

      // -----------------------------------------------------------------------
      // K) TELA "RETORNO CLIENTE" NA SIDEBAR
      // -----------------------------------------------------------------------
      var _origSwitchMainTab = switchMainTab;
      window.switchMainTab = function(tab) {
        _origSwitchMainTab(tab);
        var actions = document.getElementById("operationalTopbarActions");
        if (actions) actions.style.display = "flex";
      };

      function isTicketDueToday(t) {
        var todayBR = formatOnlyDateBR(new Date().toISOString().slice(0, 10));
        var target = getTicketTargetDateBR(t);
        return !!(target && target === todayBR);
      }

      window.v58OpenTicketById = function(ticketId) {
        var t = allTickets.find(function(x) { return String(x.id).trim() === String(ticketId).trim(); });
        if (t) window.openDrawer(t, false);
      };

      window.v57OpenReturnForTicketId = function(ticketId) {
        var t = allTickets.find(function(x) { return String(x.id).trim() === String(ticketId).trim(); });
        if (!t) return;
        activeSelectedTicket = applyExMetaToTicket(t);
        window.openPartnerReturnModal();
      };

      window.v57RenderClientReturnPane = function() {
        var tbody = document.getElementById("clientReturnTableBody");
        if (!tbody) return;
        var q = (document.getElementById("clientReturnSearch")?.value || "").toLowerCase().trim();
        var mode = document.getElementById("clientReturnFilterMode")?.value || "ALL";

        var openList = allTickets.filter(function(t) { return t.status === "Em andamento"; }).map(applyExMetaToTicket);
        var chip = document.getElementById("clientReturnCountChip");
        if (chip) chip.textContent = openList.length + " em aberto";

        var filtered = openList.filter(function(t) {
          if (mode === "TODAY" && !isTicketDueToday(t)) return false;
          if (mode === "ISENCAO" && t.solicitacao !== "Isenção") return false;
          if (mode === "PENDING_REPLY" && t.lastClientReplyAt) return false;
          if (q) {
            var hay = [t.client, t.clientId, t.ipProtocol, t.solicitacao, t.product, t.invoiceTitle, t.clientEmail].join(" ").toLowerCase();
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });

        filtered.sort(function(a, b) {
          var aT = isTicketDueToday(a) ? 1 : 0;
          var bT = isTicketDueToday(b) ? 1 : 0;
          if (aT !== bT) return bT - aT;
          var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
          return (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
        });

        if (!filtered.length) {
          tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:22px;color:var(--text-muted);">Nenhuma demanda encontrada.</td></tr>';
          return;
        }

        tbody.innerHTML = filtered.map(function(t) {
          var dueToday = isTicketDueToday(t);
          var dateStr = getTicketTargetDateBR(t) || "A definir";
          var lastSent = t.emailSentAt ? formatDateDisplay(t.emailSentAt) : "-";

          return '<tr onclick="window.v58OpenTicketById(\'' + escapeHtml(t.id) + '\')">' +
            '<td style="font-family:var(--font-mono);color:var(--text-secondary);">' + escapeHtml(t.ipProtocol || "-") + '</td>' +
            '<td style="font-weight:800;color:var(--text-main);">' + escapeHtml(t.client || "-") + '</td>' +
            '<td><span class="sla-product-muted">' + escapeHtml(normalizeProduct(t.product)) + '</span> <strong>' + escapeHtml(getDisplaySolicitation(t)) + '</strong></td>' +
            '<td><span class="bi-partner-tag">' + escapeHtml(getTicketThird(t)) + '</span></td>' +
            '<td style="font-family:var(--font-mono);">' + escapeHtml(dateStr) + (dueToday ? ' <strong style="color:var(--tp-green);font-size:10px;">(Hoje)</strong>' : '') + '</td>' +
            '<td style="font-family:var(--font-mono);font-size:11px;">' + escapeHtml(lastSent) + '</td>' +
            '<td style="text-align:center;" onclick="event.stopPropagation();">' +
              '<button type="button" class="btn-action primary" style="padding:5px 10px;font-size:11px;" onclick="window.v57OpenReturnForTicketId(\'' + escapeHtml(t.id) + '\')">Enviar</button>' +
            '</td>' +
          '</tr>';
        }).join("");
      };

      var DEFAULT_PARTNER_MACROS_HTML =
        '<option value="auto">Padrão da Solicitação</option>' +
        '<option value="em_analise">Em análise com parceiro</option>' +
        '<option value="pendencia_doc">Solicitar placa / comprovante</option>' +
        '<option value="rastreio">Código de rastreio / envio</option>' +
        '<option value="livre">Texto livre</option>';

      function isExemptionTicket(ticket) {
        if (!ticket) return false;
        var p = normalizeProduct(ticket.product);
        var s = getDisplaySolicitation(ticket);
        return s === "Isenção" && (p === "PEDÁGIO" || p === "ABASTECIMENTO");
      }

      function buildIsencaoReturnMacroText(ticket) {
        var t = applyExMetaToTicket(ticket || {});
        var rawDate = formatOnlyDateBR(t.titleEmissionDate || t.returnDate || t.titleDueDate || "");
        var dateDisplay = (rawDate && rawDate !== "A definir") ? rawDate : "xx/xx/xxxx";
        return "Sua solicitação de Isenção está programada junto ao setor Financeiro para aplicação na emissão da fatura (" + dateDisplay + "). Retornaremos com a confirmação assim que processada.";
      }

      window.openPartnerReturnModal = function() {
        if (!activeSelectedTicket) return;
        var t = applyExMetaToTicket(activeSelectedTicket);
        var emailEl = document.getElementById("partnerReturnClientEmail");
        if (emailEl) {
          emailEl.type = "text";
          emailEl.placeholder = "cliente@empresa.com.br, outro@empresa.com.br";
          emailEl.value = t.clientEmail || "";
        }
        var selEl = document.getElementById("partnerReturnMacroSelect");
        var noteChk = document.getElementById("partnerReturnSaveNoteCheck");
        if (noteChk) noteChk.checked = true;

        if (selEl) {
          if (isExemptionTicket(t)) {
            selEl.innerHTML = '<option value="solicitacao_retorno">Solicitação de retorno</option>';
            selEl.value = "solicitacao_retorno";
          } else {
            selEl.innerHTML = DEFAULT_PARTNER_MACROS_HTML;
            selEl.value = "auto";
          }
        }
        window.applyPartnerReturnMacro();
        var ov = document.getElementById("partnerReturnModalOverlay");
        if (ov) ov.style.display = "flex";
      };

      window.applyPartnerReturnMacro = function() {
        if (!activeSelectedTicket) return;
        var t = applyExMetaToTicket(activeSelectedTicket);
        var ta = document.getElementById("partnerReturnMsgInput");
        if (!ta) return;
        if (isExemptionTicket(t)) {
          ta.value = buildIsencaoReturnMacroText(t);
          return;
        }
        if (t.solicitacao === "Exceção VPO") {
          var selV = document.getElementById("partnerReturnMacroSelect");
          var modeV = selV ? (selV.value || "auto") : "auto";
          if (modeV === "auto" || modeV === "pendencia_doc") {
            ta.value = "Recebemos um posicionamento da operadora referente à solicitação de Exceção de VPO (CNPJ " + (t.vpoCnpj || "-") + "). Para concluirmos a liberação, precisamos verificar/ajustar o seguinte ponto:\n\n[INSERIR OBSERVAÇÃO DA MOVEMAIS]";
            return;
          }
        }
        var sel = document.getElementById("partnerReturnMacroSelect");
        var mode = sel ? (sel.value || "auto") : "auto";
        ta.value = buildPartnerReturnMacroText(t, mode);
      };

      window.confirmPartnerReturnEmail = function(e) {
        e.preventDefault();
        if (!activeSelectedTicket) return;
        var email = (document.getElementById("partnerReturnClientEmail")?.value || "").trim();
        var msg = (document.getElementById("partnerReturnMsgInput")?.value || "").trim();
        var saveNote = !!document.getElementById("partnerReturnSaveNoteCheck")?.checked;
        if (!isValidEmailList(email) || !msg) {
          showToast("Informe um e-mail válido e a mensagem.", true);
          return;
        }

        var now = new Date();
        var opClean = cleanOperatorName(getActiveOperator());
        var fullStampDate = formatNowBRStamp();
        var stamp = "[" + fullStampDate + " - " + opClean + " • Retorno cliente]: " + msg;

        var newDesc = activeSelectedTicket.description || "";
        if (saveNote) newDesc = newDesc ? (stamp + "\n\n" + newDesc) : stamp;

        var updatedTicket = Object.assign({}, activeSelectedTicket, {
          clientEmail: parseEmailList(email).join(", "),
          operator: cleanOperatorName(activeSelectedTicket.operator || opClean),
          description: newDesc,
          emailSentAt: now.toISOString(),
          lastClientReplyAt: now.toISOString(),
          emailSentBy: opClean,
          updatedAt: now.toISOString()
        });
        if (updatedTicket.solicitacao === "Isenção") {
          updatedTicket.bitrixLink = "";
          updatedTicket.autoEmailSubject = "";
        }

        appendEmailLogToTicket(updatedTicket, "Retorno cliente", msg, opClean);

        saveExMeta(updatedTicket.id, {
          lastClientReplyAt: updatedTicket.lastClientReplyAt,
          emailHistoryLogs: updatedTicket.emailHistoryLogs
        });
        allTickets = allTickets.map(function(t) { return t.id === updatedTicket.id ? updatedTicket : t; });
        saveStoredTickets();
        registerPendingOp("update", updatedTicket);

        dispatchToBackend({
          action: "update",
          id: updatedTicket.id,
          ticket: updatedTicket,
          sendPartnerReturn: true,
          partnerReturnMsg: msg
        }).then(function(raw) {
          var resp = null;
          try { resp = JSON.parse(raw); } catch (err) {}
          if (resp && resp.clientThreadId) {
            updatedTicket.clientThreadId = resp.clientThreadId;
            saveExMeta(updatedTicket.id, { clientThreadId: resp.clientThreadId });
            saveStoredTickets();
          }
          showToast("Retorno enviado.");
          window.v57RenderClientReturnPane();
        });

        closePartnerReturnModalDirect();
        if (document.getElementById("drawerOverlay")?.style.display === "flex") {
          window.openDrawer(updatedTicket, true);
        }
        renderAll();
        window.v57RenderClientReturnPane();
      };

      var _origOnEditSolChange = onEditDrawerSolicitacaoChange;
      window.onEditDrawerSolicitacaoChange = function() {
        _origOnEditSolChange();
        var sol = document.getElementById("editDrawerSolicitacao")?.value;
        var tercSel = document.getElementById("editDrawerTerceiro");
        if (tercSel) {
          if (sol === "Isenção") {
            tercSel.value = "Financeiro";
            tercSel.disabled = true;
          } else if (sol === "Exceção VPO") {
            tercSel.value = "MoveMais";
            tercSel.disabled = true;
          } else {
            tercSel.disabled = false;
          }
        }
        var terc = tercSel?.value;
        var linkGroup = document.getElementById("editDrawerLinkGroup");
        var linkInput = document.getElementById("editDrawerLink");
        var isTI = String(terc || "").trim().toUpperCase() === "T.I";
        if (sol === "Isenção" || !isTI) {
          if (linkGroup) linkGroup.style.display = isTI ? "block" : "none";
          if (linkInput) { linkInput.required = false; linkInput.removeAttribute("required"); }
        } else if (linkInput) {
          linkInput.required = true;
        }
      };

      var _origSaveDrawerEdit = handleSaveDrawerEdit;
      window.handleSaveDrawerEdit = function(e) {
        var sol = document.getElementById("editDrawerSolicitacao")?.value;
        var tercSel = document.getElementById("editDrawerTerceiro");
        var wasDisabled = tercSel ? tercSel.disabled : false;
        if (tercSel && sol === "Isenção") {
          tercSel.disabled = false;
          tercSel.value = "Financeiro";
        }
        var terc = tercSel?.value;
        var linkInput = document.getElementById("editDrawerLink");
        var editEmailEl = document.getElementById("editDrawerClientEmail");
        if (editEmailEl && editEmailEl.value.trim()) {
          var normalizedEmails = parseEmailList(editEmailEl.value).join(", ");
          if (!isValidEmailList(normalizedEmails)) {
            if (tercSel) tercSel.disabled = wasDisabled;
            e.preventDefault();
            showToast("Verifique os e-mails informados (separe por vírgula).", true);
            editEmailEl.focus();
            return;
          }
          editEmailEl.value = normalizedEmails;
        }
        var isTI = String(terc || "").trim().toUpperCase() === "T.I";
        if (linkInput && !isTI) {
          linkInput.required = false;
          linkInput.removeAttribute("required");
          if (sol === "Isenção") linkInput.value = "-";
        }

        var lockedEditId = (document.getElementById("editDrawerClientIdLocked")?.value || "").trim();
        _origSaveDrawerEdit(e);

        if (activeSelectedTicket) {
          var patch = {};
          if (lockedEditId) patch.clientId = lockedEditId;
          if (activeSelectedTicket.solicitacao === "Isenção") {
            patch.bitrixLink = "";
            patch.autoEmailSubject = "";
            patch.terceiro = "Financeiro";
          }
          if (Object.keys(patch).length > 0) {
            Object.assign(activeSelectedTicket, patch);
            saveExMeta(activeSelectedTicket.id, patch);
            allTickets = allTickets.map(function(tk) {
              return tk.id === activeSelectedTicket.id ? Object.assign({}, tk, patch) : tk;
            });
            saveStoredTickets();
            window.openDrawer(activeSelectedTicket, true);
          }
        }
      };

      // -----------------------------------------------------------------------
      // L) MODAL NOVA DEMANDA EM WIZARD SEQUENCIAL (1 -> 2 -> 3 -> RESUMO)
      //    - Etapa 1: Busca na base ativa de 2.918 clientes + ID Cliente bloqueado
      //    - Etapa 2: Parceiro largura total alinhada + fixo Financeiro em Isenção
      //    - Etapa 3: Valor unitário dinâmico -> Quantidade -> Valor total automático
      //               E apenas Número do título (+ Data de vencimento) digitados manualmente!
      // -----------------------------------------------------------------------
      var form = document.getElementById("newDemandForm");
      if (!form) return;
      form.noValidate = true;
      form.setAttribute("novalidate", "novalidate");

      var prodSel   = document.getElementById("modalProductSelect");
      var servSel   = document.getElementById("modalServiceSelect");
      var terSel    = document.getElementById("modalTerceiroSelect");
      var opSel     = document.getElementById("modalOperatorSelect");
      var clientInp = document.getElementById("modalClientInput");
      var clientIdLockedInp = document.getElementById("modalClientIdLocked");
      var protoInp  = document.getElementById("modalIpProtocolInput");
      var contactInp = form.querySelector('input[name="contact"]');
      var emailInp  = document.getElementById("modalClientEmailInput");
      var retInp    = document.getElementById("modalReturnDateInput");
      var descInp   = document.getElementById("modalDescInput");
      var linkInp   = document.getElementById("modalLinkInput");

      function stripAllRequiredInModal() {
        var allControls = form.querySelectorAll("input, select, textarea");
        for (var i = 0; i < allControls.length; i++) {
          allControls[i].required = false;
          allControls[i].removeAttribute("required");
        }
      }
      stripAllRequiredInModal();

      if (opSel) {
        var opWrap = opSel.parentElement;
        var opLbl = opWrap ? opWrap.querySelector("label") : null;
        if (opLbl) opLbl.innerText = "Operador *";
        var opRow = document.getElementById("v55FixedOperatorRow");
        if (!opRow && opWrap) {
          opRow = document.createElement("div");
          opRow.className = "form-col-full";
          opRow.id = "v55FixedOperatorRow";
          opRow.appendChild(opWrap);
          var afterPhone = (contactInp && contactInp.parentElement) ? contactInp.parentElement.nextElementSibling : null;
          if (afterPhone) form.insertBefore(opRow, afterPhone);
        }
      }

      if (prodSel && !prodSel.querySelector('option[value=""]')) {
        var optEmpty = document.createElement("option");
        optEmpty.value = "";
        optEmpty.textContent = "Selecione...";
        prodSel.insertBefore(optEmpty, prodSel.firstChild);
      }

      var emailWrap = emailInp ? emailInp.parentElement : null;
      if (emailInp) {
        emailInp.type = "text";
        emailInp.placeholder = "cliente@empresa.com.br, outro@empresa.com.br";
        var eLbl = emailWrap ? emailWrap.querySelector("label") : null;
        if (eLbl) eLbl.innerText = "E-mail do cliente (separe por vírgula se houver mais de um) *";
      }

      var stepperEl = document.getElementById("v59Stepper");
      if (!stepperEl) {
        stepperEl = document.createElement("div");
        stepperEl.id = "v59Stepper";
        stepperEl.className = "v59-stepper";
        form.insertBefore(stepperEl, form.firstChild);
      }

      var exBox = document.getElementById("v55ExemptionBox");
      if (!exBox) {
        exBox = document.createElement("div");
        exBox.id = "v55ExemptionBox";
        exBox.className = "form-col-full";
        exBox.style.cssText = "display:none;flex-direction:column;gap:10px;";
        exBox.innerHTML =
          '<div id="v55EmailSlot"></div>' +
          '<div class="edit-grid-2">' +
            '<div>' +
              '<label class="edit-label">Tipo de isenção *</label>' +
              '<select class="edit-select" id="v55ExType">' +
                '<option value="">Selecione...</option>' +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label class="edit-label">Título emitido? *</label>' +
              '<select class="edit-select" id="v55TitleIssued">' +
                '<option value="">Selecione...</option>' +
                '<option value="SIM">Sim</option>' +
                '<option value="NAO">Não</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="v62-grid-3">' +
            '<div>' +
              '<label class="edit-label" id="v62UnitValueLabel">Valor unitário *</label>' +
              '<input class="edit-input" type="text" id="v62ExUnitValue" value="" placeholder="R$ 0,00" />' +
            '</div>' +
            '<div>' +
              '<label class="edit-label">Quantidade *</label>' +
              '<input class="edit-input" type="number" min="1" step="1" id="v55ExQty" value="1" />' +
            '</div>' +
            '<div>' +
              '<label class="edit-label">Valor total</label>' +
              '<input class="edit-input v62-locked-input" type="text" id="v55ExValue" value="" readonly tabindex="-1" placeholder="R$ 0,00" />' +
            '</div>' +
          '</div>' +
          '<div id="v55TitleYesFields" style="display:none;" class="edit-grid-2">' +
            '<div><label class="edit-label">Número do título *</label><input class="edit-input" type="text" id="v55TitleNum" placeholder="Digite o nº do título" /></div>' +
            '<div><label class="edit-label">Data de vencimento *</label><input class="edit-input" type="date" id="v55TitleDue" /></div>' +
          '</div>' +
          '<div id="v55TitleNoFields" style="display:none;">' +
            '<label class="edit-label">Data de emissão *</label>' +
            '<input class="edit-input" type="date" id="v55EmissionDate" />' +
          '</div>' +
          '<div>' +
            '<label class="edit-label">Observações / Informações complementares (opcional)</label>' +
            '<textarea class="edit-textarea" id="v61ExNotes" rows="2" placeholder="Observações internas sobre a isenção..."></textarea>' +
          '</div>';

        var origFooterRef = form.lastElementChild;
        if (origFooterRef) form.insertBefore(exBox, origFooterRef);
        else form.appendChild(exBox);
      }

      var vpoAttachmentState = null;

      function formatCnpjMaskV68(raw) {
        var d = String(raw || "").replace(/\D/g, "").slice(0, 14);
        if (d.length <= 2) return d;
        if (d.length <= 5) return d.slice(0, 2) + "." + d.slice(2);
        if (d.length <= 8) return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5);
        if (d.length <= 12) return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8);
        return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8, 12) + "-" + d.slice(12);
      }

      function normalizePlatesListV68(rawText) {
        var raw = String(rawText || "").toUpperCase();
        var plateRe = new RegExp("\\b[A-Z]{3}[-\\s]?[0-9][A-Z0-9][0-9]{2}\\b", "g");
        var regexMatches = raw.match(plateRe);
        var tokens = regexMatches
          ? regexMatches.map(function(p) { return p.replace(/[-\s]/g, ""); })
          : raw.split(/[,;\n\r\t]+/).map(function(s) { return s.replace(/[^A-Z0-9]/g, "").trim(); }).filter(function(s) { return s.length >= 6 && s.length <= 8; });
        var unique = [];
        var seen = {};
        tokens.forEach(function(p) {
          if (p && !seen[p]) { seen[p] = true; unique.push(p); }
        });
        return unique;
      }

      function extractPlatesFromStructuredRowsV68(rowsArray) {
        if (!Array.isArray(rowsArray) || !rowsArray.length) return [];
        var collected = [];
        var colNameRe = new RegExp("placa|veiculo|veículo|plate", "i");
        if (typeof rowsArray[0] === "object" && !Array.isArray(rowsArray[0]) && rowsArray[0] !== null) {
          var keys = Object.keys(rowsArray[0]);
          var plateKey = keys.find(function(k) { return colNameRe.test(k); });
          rowsArray.forEach(function(obj) {
            if (!obj) return;
            if (plateKey && obj[plateKey] !== undefined) {
              collected.push(String(obj[plateKey]));
            } else {
              Object.keys(obj).forEach(function(k) { collected.push(String(obj[k] || "")); });
            }
          });
          return normalizePlatesListV68(collected.join(", "));
        }
        var headerRow = Array.isArray(rowsArray[0]) ? rowsArray[0] : [];
        var plateColIdx = -1;
        headerRow.forEach(function(cell, idx) {
          if (plateColIdx === -1 && colNameRe.test(String(cell || ""))) {
            plateColIdx = idx;
          }
        });
        var startRow = plateColIdx >= 0 ? 1 : 0;
        for (var r = startRow; r < rowsArray.length; r++) {
          var row = rowsArray[r];
          if (!Array.isArray(row)) continue;
          if (plateColIdx >= 0 && row[plateColIdx] !== undefined) {
            collected.push(String(row[plateColIdx]));
          } else {
            collected.push(row.join(" "));
          }
        }
        return normalizePlatesListV68(collected.join(", "));
      }

      function updateVpoPlatesCountBadgeV68() {
        var inp = document.getElementById("v68VpoPlates");
        var badge = document.getElementById("v68VpoPlatesCount");
        if (!inp || !badge) return;
        var list = normalizePlatesListV68(inp.value);
        badge.textContent = list.length > 0 ? (list.length + " placa(s) identificada(s)") : "";
      }

      function renderVpoAttachmentStatusV68() {
        var pillWrap = document.getElementById("v68VpoFileStatus");
        if (!pillWrap) return;
        if (!vpoAttachmentState) {
          pillWrap.style.display = "none";
          pillWrap.innerHTML = "";
          return;
        }
        var kb = Math.max(1, Math.round((vpoAttachmentState.sizeBytes || 0) / 1024));
        var countInfo = vpoAttachmentState.extractedCount > 0
          ? (" • " + vpoAttachmentState.extractedCount + " placa(s) extraída(s)")
          : " • Será anexado no e-mail";
        pillWrap.style.display = "flex";
        pillWrap.innerHTML =
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📎 <strong>' + escapeHtml(vpoAttachmentState.name) + '</strong> <span style="color:var(--text-muted);font-size:10.5px;">(' + kb + ' KB' + countInfo + ')</span></span>' +
          '<button type="button" class="btn-stamp" onclick="window.v68ClearVpoAttachment()">✕ Remover</button>';
      }

      window.v68ClearVpoAttachment = function() {
        vpoAttachmentState = null;
        var fi = document.getElementById("v68VpoFileInput");
        if (fi) fi.value = "";
        renderVpoAttachmentStatusV68();
      };

      async function handleVpoFileImportV68(file) {
        if (!file) return;
        if (file.size > 7 * 1024 * 1024) {
          showToast("O arquivo excede 7 MB. Prefira planilha CSV, Excel ou PDF compacto.", true);
          return;
        }

        var base64Data = await new Promise(function(resolve, reject) {
          var reader = new FileReader();
          reader.onload = function() {
            var res = String(reader.result || "");
            var commaIdx = res.indexOf(",");
            resolve(commaIdx !== -1 ? res.slice(commaIdx + 1) : res);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        var ext = (file.name.split(".").pop() || "").toLowerCase();
        var extractedPlates = [];

        try {
          if (ext === "csv" || ext === "txt") {
            var textContent = await file.text();
            var lines = textContent.split(/\r?\n/).filter(function(l) { return l.trim() !== ""; });
            var sep = (lines[0] && lines[0].indexOf(";") !== -1) ? ";" : ",";
            var quoteTrimRe = new RegExp("^[\"'\\s]+|[\"'\\s]+$", "g");
            var csvRows = lines.map(function(l) { return l.split(sep).map(function(c) { return c.replace(quoteTrimRe, ""); }); });
            extractedPlates = extractPlatesFromStructuredRowsV68(csvRows);
            if (!extractedPlates.length) extractedPlates = normalizePlatesListV68(textContent);
          } else if (ext === "json") {
            var jsonTxt = await file.text();
            var parsedJson = JSON.parse(jsonTxt);
            var arrJson = Array.isArray(parsedJson) ? parsedJson : (parsedJson.data || parsedJson.placas || parsedJson.items || [parsedJson]);
            if (Array.isArray(arrJson) && arrJson.length && typeof arrJson[0] === "string") {
              extractedPlates = normalizePlatesListV68(arrJson.join(", "));
            } else {
              extractedPlates = extractPlatesFromStructuredRowsV68(arrJson);
            }
            if (!extractedPlates.length) extractedPlates = normalizePlatesListV68(jsonTxt);
          } else if ((ext === "xlsx" || ext === "xls") && window.XLSX) {
            var ab = await file.arrayBuffer();
            var wb = XLSX.read(ab, { type: "array" });
            var firstSheet = wb.Sheets[wb.SheetNames[0]];
            var matrix = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
            extractedPlates = extractPlatesFromStructuredRowsV68(matrix);
          } else if (ext === "pdf" && window.pdfjsLib) {
            var pdfBuf = await file.arrayBuffer();
            var pdfDoc = await pdfjsLib.getDocument({ data: pdfBuf }).promise;
            var fullPdfTxt = "";
            for (var p = 1; p <= pdfDoc.numPages; p++) {
              var pg = await pdfDoc.getPage(p);
              var tc = await pg.getTextContent();
              fullPdfTxt += tc.items.map(function(it) { return it.str; }).join(" ") + "\n";
            }
            extractedPlates = normalizePlatesListV68(fullPdfTxt);
          }
        } catch (errParse) {
          console.warn("Aviso ao extrair placas do arquivo:", errParse);
        }

        if (extractedPlates.length > 0) {
          var platesInp = document.getElementById("v68VpoPlates");
          if (platesInp) {
            var existingPlates = normalizePlatesListV68(platesInp.value);
            var merged = existingPlates.slice();
            extractedPlates.forEach(function(pl) {
              if (merged.indexOf(pl) === -1) merged.push(pl);
            });
            platesInp.value = merged.join(", ");
            updateVpoPlatesCountBadgeV68();
          }
        }

        vpoAttachmentState = {
          name: file.name,
          mimeType: file.type || "application/octet-stream",
          base64: base64Data,
          sizeBytes: file.size,
          extractedCount: extractedPlates.length
        };
        renderVpoAttachmentStatusV68();
        showToast(extractedPlates.length > 0
          ? ("Arquivo anexado • " + extractedPlates.length + " placa(s) lida(s) automaticamente!")
          : "Arquivo anexado para envio no e-mail da MoveMais!");
      }

      var vpoBox = document.getElementById("v68VpoBox");
      if (!vpoBox) {
        vpoBox = document.createElement("div");
        vpoBox.id = "v68VpoBox";
        vpoBox.className = "form-col-full";
        vpoBox.style.cssText = "display:none;flex-direction:column;gap:12px;";
        vpoBox.innerHTML =
          '<div class="v68-vpo-section-block">' +
            '<div class="v68-vpo-block-title">E-mail do cliente</div>' +
            '<div id="v68VpoEmailSlot"></div>' +
          '</div>' +
          '<div class="v68-vpo-section-block">' +
            '<div class="v68-vpo-block-title">Dados da exceção</div>' +
            '<div>' +
              '<label class="edit-label">CNPJ ANTT *</label>' +
              '<input class="edit-input" type="text" id="v68VpoCnpj" placeholder="00.000.000/0001-00" maxlength="18" autocomplete="off" />' +
            '</div>' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">' +
                '<label class="edit-label" style="margin:0;">Placas (separadas por vírgula)</label>' +
                '<span id="v68VpoPlatesCount" style="font-size:10px;font-weight:700;color:var(--tp-green);font-family:var(--font-mono);"></span>' +
              '</div>' +
              '<textarea class="edit-textarea" id="v68VpoPlates" rows="2" placeholder="Ex.: ABC1D23, DEF4G56, GHI7J89"></textarea>' +
            '</div>' +
            '<div>' +
              '<label class="edit-label">Importar planilha / arquivo de placas (PDF, CSV, JSON ou Excel)</label>' +
              '<div class="v68-dropzone" id="v68VpoDropzone">' +
                '<div class="v68-dropzone-title">📥 Arraste o arquivo aqui ou clique para selecionar</div>' +
                '<div class="v68-dropzone-sub">Extrai a coluna de placas automaticamente e anexa o arquivo no e-mail enviado à MoveMais</div>' +
              '</div>' +
              '<input type="file" id="v68VpoFileInput" accept=".csv,.json,.pdf,.xlsx,.xls,.txt" style="display:none;" />' +
              '<div class="v68-file-pill" id="v68VpoFileStatus" style="display:none;margin-top:6px;"></div>' +
            '</div>' +
          '</div>' +
          '<div class="v68-vpo-section-block">' +
            '<div class="v68-vpo-block-title">Detalhes da solicitação</div>' +
            '<div>' +
              '<label class="edit-label">Observações / Detalhes complementares (opcional)</label>' +
              '<textarea class="edit-textarea" id="v68VpoDetails" rows="2" placeholder="Informações adicionais sobre a solicitação de exceção VPO (opcional)..."></textarea>' +
            '</div>' +
          '</div>';

        var origFooterRefVpo = form.lastElementChild;
        if (origFooterRefVpo) form.insertBefore(vpoBox, origFooterRefVpo);
        else form.appendChild(vpoBox);

        var cnpjElVpo = document.getElementById("v68VpoCnpj");
        if (cnpjElVpo) {
          cnpjElVpo.addEventListener("input", function() {
            cnpjElVpo.value = formatCnpjMaskV68(cnpjElVpo.value);
          });
        }
        var platesElVpo = document.getElementById("v68VpoPlates");
        if (platesElVpo) {
          platesElVpo.addEventListener("input", updateVpoPlatesCountBadgeV68);
          platesElVpo.addEventListener("blur", function() {
            var norm = normalizePlatesListV68(platesElVpo.value);
            if (norm.length > 0) platesElVpo.value = norm.join(", ");
            updateVpoPlatesCountBadgeV68();
          });
        }

        var dzEl = document.getElementById("v68VpoDropzone");
        var fiEl = document.getElementById("v68VpoFileInput");
        if (dzEl && fiEl) {
          dzEl.addEventListener("click", function() { fiEl.click(); });
          fiEl.addEventListener("change", function(ev) {
            var f = ev.target.files && ev.target.files[0];
            if (f) handleVpoFileImportV68(f);
          });
          dzEl.addEventListener("dragover", function(ev) {
            ev.preventDefault();
            dzEl.classList.add("is-dragover");
          });
          dzEl.addEventListener("dragleave", function() {
            dzEl.classList.remove("is-dragover");
          });
          dzEl.addEventListener("drop", function(ev) {
            ev.preventDefault();
            dzEl.classList.remove("is-dragover");
            var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
            if (f) handleVpoFileImportV68(f);
          });
        }
      }

      var summaryBox = document.getElementById("v59SummaryBox");
      if (!summaryBox) {
        summaryBox = document.createElement("div");
        summaryBox.id = "v59SummaryBox";
        summaryBox.className = "v59-summary-box";
        var origFooterRef2 = form.lastElementChild;
        if (origFooterRef2) form.insertBefore(summaryBox, origFooterRef2);
        else form.appendChild(summaryBox);
      }

      var legacyFooterRow = form.lastElementChild;
      if (legacyFooterRow && legacyFooterRow.id !== "v59WizardNav") {
        legacyFooterRow.dataset.legacyFooter = "1";
        legacyFooterRow.style.display = "none";
      }

      var navBar = document.getElementById("v59WizardNav");
      if (!navBar) {
        navBar = document.createElement("div");
        navBar.id = "v59WizardNav";
        navBar.className = "v59-wizard-nav";
        navBar.innerHTML =
          '<button type="button" class="btn-action" id="v59BtnBack">← Voltar</button>' +
          '<div style="display:flex;gap:8px;margin-left:auto;">' +
            '<button type="button" class="btn-action" onclick="closeModalDirect(null)">Cancelar</button>' +
            '<button type="button" class="btn-action primary" id="v59BtnNext">Continuar →</button>' +
            '<button type="submit" class="btn-action primary" id="v59BtnSubmit" style="display:none;">Registrar</button>' +
          '</div>';
        form.appendChild(navBar);
      }

      function formatBRLFromCents(cents) {
        var safe = isFinite(cents) && cents >= 0 ? cents : 0;
        return "R$ " + (safe / 100).toFixed(2).replace(".", ",");
      }
      function parseBRLToCents(str) {
        var digits = String(str || "").replace(/\D/g, "");
        return digits ? parseInt(digits, 10) : 0;
      }

      var unitValEl = document.getElementById("v62ExUnitValue");
      var qtyEl     = document.getElementById("v55ExQty");
      var totalValEl = document.getElementById("v55ExValue");
      var exTypeEl  = document.getElementById("v55ExType");

      function recalculateExemptionTotal() {
        var q = parseInt(qtyEl?.value || "1", 10);
        if (isNaN(q) || q < 1) q = 1;
        if (!totalValEl) return;
        if (unitPriceCents > 0) {
          totalValEl.value = formatBRLFromCents(unitPriceCents * q);
        } else {
          totalValEl.value = "";
        }
      }

      if (exTypeEl) {
        exTypeEl.addEventListener("change", syncDynamicUnitValueLabel);
      }

      if (unitValEl) {
        unitValEl.addEventListener("input", function() {
          var rawDigits = String(unitValEl.value || "").replace(/\D/g, "");
          if (!rawDigits) {
            unitValEl.value = "";
            unitPriceCents = 0;
            recalculateExemptionTotal();
            return;
          }
          unitPriceCents = parseInt(rawDigits, 10);
          unitValEl.value = formatBRLFromCents(unitPriceCents);
          recalculateExemptionTotal();
        });
      }

      if (qtyEl) {
        qtyEl.addEventListener("input", recalculateExemptionTotal);
        qtyEl.addEventListener("change", recalculateExemptionTotal);
      }

      var titleIssuedEl = document.getElementById("v55TitleIssued");
      if (titleIssuedEl) {
        titleIssuedEl.addEventListener("change", function() {
          var v = titleIssuedEl.value;
          var yesB = document.getElementById("v55TitleYesFields");
          var noB  = document.getElementById("v55TitleNoFields");
          if (yesB) yesB.style.display = (v === "SIM") ? "grid" : "none";
          if (noB)  noB.style.display  = (v === "NAO") ? "block" : "none";
        });
      }

      window.v55BuildClientFinalizedEmail = function(t) {
        var rec = t || {};
        var name = String(rec.client || "Cliente").trim();
        var proto = String(rec.ipProtocol || "").trim();
        var titleNum = String(rec.invoiceTitle || "-").trim();
        var discount = String(rec.value || "-").trim();
        var opName = cleanOperatorName(rec.operator || (typeof getActiveOperator === "function" ? getActiveOperator() : "Leandro"));
        return [
          "Olá, " + name + "!",
          "",
          "Este chamado está sendo tratado sob protocolo: " + proto,
          "",
          "Em retorno à sua solicitação, informamos que os valores abaixo foram isentos da sua fatura atual.",
          "",
          "Nome do cliente: " + name,
          "Número do título: " + titleNum,
          "Desconto aplicado: " + discount,
          "",
          "Dúvidas, coloco-me à disposição.",
          "",
          "Atenciosamente,",
          opName
        ].join("\n");
      };

      function buildWizardSummaryHtml() {
        var servVal = servSel?.value || "";
        var isEx = (servVal === "Isenção");
        var isVpo = (servVal === "Exceção VPO");
        var iss = titleIssuedEl?.value || "";
        var clientDisplay = (clientInp?.value || "").trim();
        var lockedCid = (clientIdLockedInp?.value || "").trim();

        var rows = [
          ["Cliente", lockedCid ? (clientDisplay + " (ID " + lockedCid + ")") : clientDisplay],
          ["Protocolo", (protoInp?.value || "").trim()],
          ["Telefone", (contactInp?.value || "").trim()],
          ["Operador", cleanOperatorName(opSel?.value || "-")],
          ["Produto", normalizeProduct(prodSel?.value || "")],
          ["Solicitação", servVal || "-"],
          ["Parceiro", isEx ? "Financeiro" : (isVpo ? "MoveMais" : (terSel?.value || "-"))]
        ];

        if ((emailInp?.value || "").trim()) {
          rows.push(["E-mail cliente", parseEmailList(emailInp.value).join(", ")]);
        }

        if (isEx) {
          rows.push(["Tipo de isenção", formatExemptionTariffLabel(exTypeEl?.value)]);
          rows.push(["Valor unitário", unitValEl?.value || "-"]);
          rows.push(["Quantidade", (qtyEl?.value || "1") + "x"]);
          rows.push(["Valor total", totalValEl?.value || "-"]);
          if (iss === "SIM") {
            rows.push(["Número do título", document.getElementById("v55TitleNum")?.value || "-"]);
            rows.push(["Data de vencimento", formatOnlyDateBR(document.getElementById("v55TitleDue")?.value) || "-"]);
          } else {
            rows.push(["Emissão prevista", formatOnlyDateBR(document.getElementById("v55EmissionDate")?.value) || "-"]);
          }
          var exN = (document.getElementById("v61ExNotes")?.value || "").trim();
          if (exN) rows.push(["Observações", exN]);
        } else if (isVpo) {
          var cnpjVal = (document.getElementById("v68VpoCnpj")?.value || "").trim();
          var normPl = normalizePlatesListV68(document.getElementById("v68VpoPlates")?.value || "");
          var vpoDet = (document.getElementById("v68VpoDetails")?.value || "").trim();
          rows.push(["CNPJ ANTT", cnpjVal || "-"]);
          rows.push(["Placas", normPl.length > 0 ? (normPl.length + " placa(s): " + normPl.join(", ")) : (vpoAttachmentState ? "Conforme planilha em anexo" : "-")]);
          if (vpoAttachmentState && vpoAttachmentState.name) {
            rows.push(["Planilha anexada", vpoAttachmentState.name]);
          }
          if (vpoDet) rows.push(["Detalhes da solicitação", vpoDet]);
        } else if (typeof window.v110AppendSummaryRows === "function" && window.v110AppendSummaryRows(servVal, rows)) {
          // Rows populated by custom Contestação / Cobrança fora da TAG handler
        } else {
          var isTI = String(terSel?.value || "").trim().toUpperCase() === "T.I";
          if (isTI && (linkInp?.value || "").trim()) rows.push(["Card Bitrix", linkInp.value.trim()]);
          if ((retInp?.value || "").trim()) rows.push(["Data prevista", formatOnlyDateBR(retInp.value)]);
          if ((descInp?.value || "").trim()) rows.push(["Detalhes", descInp.value.trim()]);
        }

        return '<div class="v59-summary-title">Resumo da Demanda</div>' +
          rows.map(function(r) {
            return '<div class="v59-summary-row"><span>' + escapeHtml(r[0]) + '</span><strong>' + escapeHtml(r[1] || "-") + '</strong></div>';
          }).join("");
      }

      function syncTerceiroLockState() {
        if (!terSel) return;
        var servVal = servSel?.value || "";
        if (servVal === "Isenção") {
          terSel.value = "Financeiro";
          terSel.disabled = true;
          terSel.classList.add("v62-locked-select");
        } else if (servVal === "Exceção VPO") {
          terSel.value = "MoveMais";
          terSel.disabled = true;
          terSel.classList.add("v62-locked-select");
        } else {
          terSel.disabled = false;
          terSel.classList.remove("v62-locked-select");
        }
      }

      function renderWizardStep() {
        stripAllRequiredInModal();

        var stepNames = ["Cliente", "Classificação", "Dados", "Resumo"];
        stepperEl.innerHTML = stepNames.map(function(nm, idx) {
          var n = idx + 1;
          var cls = (n === currentWizardStep) ? "active" : (n < currentWizardStep ? "done" : "");
          var dotTxt = (n < currentWizardStep) ? "✓" : String(n);
          return '<div class="v59-step-indicator ' + cls + '"><span class="v59-step-dot">' + dotTxt + '</span><span>' + nm + '</span></div>';
        }).join("");

        Array.from(form.children).forEach(function(ch) {
          if (ch.id === "v59Stepper" || ch.id === "v59WizardNav") return;
          ch.style.display = "none";
        });

        var opRow = document.getElementById("v55FixedOperatorRow");
        var clientRowWrap = clientInp ? clientInp.closest(".v62-client-id-row") : null;

        if (currentWizardStep === 1) {
          if (clientRowWrap) clientRowWrap.style.display = "flex";
          else if (clientInp?.parentElement) clientInp.parentElement.style.display = "";
          if (protoInp?.parentElement)  protoInp.parentElement.style.display = "";
          if (contactInp?.parentElement) contactInp.parentElement.style.display = "";
          if (opRow) opRow.style.display = "";
          if (opSel?.parentElement) opSel.parentElement.style.display = "";
        } else if (currentWizardStep === 2) {
          if (prodSel?.parentElement) prodSel.parentElement.style.display = "";
          if (servSel?.parentElement) servSel.parentElement.style.display = "";
          if (terSel?.parentElement)  terSel.parentElement.style.display = "";
          syncTerceiroLockState();
          if (normalizeProduct(prodSel?.value || "") === "MANUTENÇÃO") {
            var dafProdGrp = document.getElementById("modalManutDafProductGroup");
            if (dafProdGrp) dafProdGrp.style.display = "block";
            if (document.getElementById("modalManutIsDafSelect")?.value === "SIM") {
              var mTipoGrp = document.getElementById("modalManutTipoGroup");
              if (mTipoGrp) mTipoGrp.style.display = "block";
              if (document.getElementById("modalManutTipoSelect")?.value === "Estabelecimento") {
                var dafGrp = document.getElementById("modalDafGroup");
                if (dafGrp) dafGrp.style.display = "block";
              }
            }
          }
        } else if (currentWizardStep === 3) {
          var servVal = servSel?.value || "";
          var isEx  = (servVal === "Isenção");
          var isVpo = (servVal === "Exceção VPO");

          if (isEx) {
            syncExemptionTypeOptionsByProduct(prodSel?.value || "PEDÁGIO", true);
            syncDynamicUnitValueLabel();
            var slot = document.getElementById("v55EmailSlot");
            if (slot && emailWrap && emailWrap.parentElement !== slot) slot.appendChild(emailWrap);
            if (emailWrap) emailWrap.style.display = "";
            exBox.style.display = "flex";
            var issVal = titleIssuedEl?.value || "";
            document.getElementById("v55TitleYesFields").style.display = (issVal === "SIM") ? "grid" : "none";
            document.getElementById("v55TitleNoFields").style.display  = (issVal === "NAO") ? "block" : "none";
          } else if (isVpo) {
            var vpoEmailSlot = document.getElementById("v68VpoEmailSlot");
            if (vpoEmailSlot && emailWrap && emailWrap.parentElement !== vpoEmailSlot) {
              vpoEmailSlot.appendChild(emailWrap);
            }
            if (emailWrap) emailWrap.style.display = "";
            var hcOld = document.getElementById("v45HelperContainer");
            if (hcOld) hcOld.style.display = "none";
            if (retInp?.parentElement) retInp.parentElement.style.display = "none";
            vpoBox.style.display = "flex";
          } else {
            if (emailWrap) {
              form.insertBefore(emailWrap, stepperEl.nextSibling);
            }
            if (emailWrap) emailWrap.style.display = "";
            var isTI = String(terSel?.value || "").trim().toUpperCase() === "T.I";
            var linkGrp = document.getElementById("modalLinkGroup");
            if (linkGrp) linkGrp.style.display = isTI ? "block" : "none";

            var hc = document.getElementById("v45HelperContainer");
            if (hc && (servVal === "Cobrança fora da TAG" || servVal === "Contestação")) {
              var tb = document.getElementById("v45TagBox");
              var cb = document.getElementById("v45ContestBox");
              var vb = document.getElementById("v45VpoBox");
              if (tb) tb.style.display = (servVal === "Cobrança fora da TAG") ? "block" : "none";
              if (cb) cb.style.display = (servVal === "Contestação") ? "block" : "none";
              if (vb) vb.style.display = "none";
              hc.style.display = "flex";
            }

            if (retInp?.parentElement) retInp.parentElement.style.display = "";
            if (descInp?.parentElement) descInp.parentElement.style.display = "";
          }
        } else if (currentWizardStep === 4) {
          summaryBox.innerHTML = buildWizardSummaryHtml();
          summaryBox.style.display = "flex";
        }

        var hcLegacy = document.getElementById("v45HelperContainer");
        if (hcLegacy) hcLegacy.style.display = "none";
        if (typeof syncContestAndForaTagWizardView === "function") syncContestAndForaTagWizardView();
        var btnBack = document.getElementById("v59BtnBack");
        var btnNext = document.getElementById("v59BtnNext");
        var btnSub  = document.getElementById("v59BtnSubmit");
        if (btnBack) btnBack.style.visibility = (currentWizardStep > 1) ? "visible" : "hidden";
        if (btnNext) btnNext.style.display = (currentWizardStep < 4) ? "inline-flex" : "none";
        if (btnSub)  btnSub.style.display  = (currentWizardStep === 4) ? "inline-flex" : "none";
      }

      function validateWizardStep(step) {
        if (step === 1) {
          var typedClient = (clientInp?.value || "").trim();
          if (!typedClient) { showToast("Informe o cliente.", true); clientInp?.focus(); return false; }
          var exactMatch = findExactClientByName(typedClient);
          if (exactMatch && clientIdLockedInp) clientIdLockedInp.value = exactMatch.id;
          if (!(protoInp?.value || "").trim())   { showToast("Informe o protocolo.", true); protoInp?.focus(); return false; }
          if (!(contactInp?.value || "").trim()) { showToast("Informe o telefone.", true); contactInp?.focus(); return false; }
          if (!(opSel?.value || "").trim())      { showToast("Selecione o operador.", true); opSel?.focus(); return false; }
          return true;
        }
        if (step === 2) {
          if (!(prodSel?.value || "").trim()) { showToast("Selecione o produto.", true); prodSel?.focus(); return false; }
          if (!(servSel?.value || "").trim()) { showToast("Selecione a solicitação.", true); servSel?.focus(); return false; }
          var sv = servSel?.value || "";
          var tercVal = sv === "Isenção" ? "Financeiro" : (sv === "Exceção VPO" ? "MoveMais" : (terSel?.value || "").trim());
          if (!tercVal) { showToast("Selecione o parceiro.", true); terSel?.focus(); return false; }
          return true;
        }
        if (step === 3) {
          var sv3 = servSel?.value || "";
          var isEx = (sv3 === "Isenção");
          var isVpo = (sv3 === "Exceção VPO");
          var eVal = (emailInp?.value || "").trim();

          if (isEx) {
            if (!isValidEmailList(eVal)) { showToast("Informe um e-mail válido.", true); emailInp?.focus(); return false; }
            var exType = (exTypeEl?.value || "").trim();
            var issued = (titleIssuedEl?.value || "").trim();
            if (!exType) { showToast("Selecione o tipo de isenção.", true); exTypeEl?.focus(); return false; }
            if (!issued) { showToast("Informe se o título foi emitido.", true); titleIssuedEl?.focus(); return false; }
            if (unitPriceCents <= 0 || parseBRLToCents(totalValEl?.value) <= 0) {
              showToast("Digite o valor unitário da isenção.", true);
              unitValEl?.focus();
              return false;
            }
            var qCheck = parseInt(qtyEl?.value || "0", 10);
            if (isNaN(qCheck) || qCheck < 1) {
              showToast("Informe uma quantidade válida.", true);
              qtyEl?.focus();
              return false;
            }
            if (issued === "SIM") {
              if (!(document.getElementById("v55TitleNum")?.value || "").trim()) {
                showToast("Digite o número do título.", true);
                document.getElementById("v55TitleNum")?.focus();
                return false;
              }
              if (!(document.getElementById("v55TitleDue")?.value || "").trim()) {
                showToast("Informe a data de vencimento.", true);
                document.getElementById("v55TitleDue")?.focus();
                return false;
              }
            } else {
              if (!(document.getElementById("v55EmissionDate")?.value || "").trim()) {
                showToast("Informe a data de emissão.", true);
                document.getElementById("v55EmissionDate")?.focus();
                return false;
              }
            }
            return true;
          } else if (isVpo) {
            var cnpjEl = document.getElementById("v68VpoCnpj");
            var cnpjDigits = String(cnpjEl?.value || "").replace(/\D/g, "");
            if (cnpjDigits.length < 14) {
              showToast("Informe o CNPJ ANTT completo (14 dígitos).", true);
              cnpjEl?.focus();
              return false;
            }
            var plInp = document.getElementById("v68VpoPlates");
            var normPl = normalizePlatesListV68(plInp?.value || "");
            if (!normPl.length && !vpoAttachmentState) {
              showToast("Informe as placas separadas por vírgula ou anexe a planilha/arquivo.", true);
              plInp?.focus();
              return false;
            }
            if (normPl.length && plInp) plInp.value = normPl.join(", ");
            if (!isValidEmailList(eVal)) {
              showToast("Informe um e-mail válido do cliente.", true);
              emailInp?.focus();
              return false;
            }
            return true;
          } else {
            if (typeof window.v110ValidateStep3Custom === "function") {
              var customCheck = window.v110ValidateStep3Custom(sv3, eVal);
              if (customCheck !== null && customCheck !== undefined) return customCheck;
            }
            if (!isValidEmailList(eVal)) { showToast("Informe um e-mail válido do cliente.", true); emailInp?.focus(); return false; }
            var isTI = String(terSel?.value || "").trim().toUpperCase() === "T.I";
            if (isTI && !(linkInp?.value || "").trim()) { showToast("Informe o link do Bitrix.", true); linkInp?.focus(); return false; }
            if (!(descInp?.value || "").trim()) { showToast("Informe os detalhes.", true); descInp?.focus(); return false; }
            return true;
          }
        }
        return true;
      }

      document.getElementById("v59BtnNext").addEventListener("click", function() {
        if (!validateWizardStep(currentWizardStep)) return;
        currentWizardStep = Math.min(4, currentWizardStep + 1);
        renderWizardStep();
      });

      document.getElementById("v59BtnBack").addEventListener("click", function() {
        currentWizardStep = Math.max(1, currentWizardStep - 1);
        renderWizardStep();
      });

      form.addEventListener("keydown", function(ev) {
        if (ev.key === "Enter" && ev.target && ev.target.tagName !== "TEXTAREA" && currentWizardStep < 4) {
          var suggestBox = document.getElementById("v62ClientSuggestBox");
          if (suggestBox && suggestBox.style.display === "block") return;
          ev.preventDefault();
          if (validateWizardStep(currentWizardStep)) {
            currentWizardStep = Math.min(4, currentWizardStep + 1);
            renderWizardStep();
          }
        }
      });

      window.openNewModal = function() {
        isSubmittingDemand = false;
        unitPriceCents = 0;
        currentWizardStep = 1;
        vpoAttachmentState = null;
        form.reset();
        stripAllRequiredInModal();

        if (typeof refreshOperatorDropdowns === "function") refreshOperatorDropdowns();
        if (opSel && typeof getActiveOperator === "function") opSel.value = getActiveOperator();
        if (clientIdLockedInp) clientIdLockedInp.value = "";
        if (prodSel) prodSel.value = "";
        if (servSel) servSel.innerHTML = "";
        if (terSel) { terSel.disabled = false; terSel.value = ""; terSel.classList.remove("v62-locked-select"); }
        if (unitValEl) unitValEl.value = "";
        if (qtyEl) qtyEl.value = "1";
        if (totalValEl) totalValEl.value = "";
        ["v55ExType", "v55TitleIssued", "v55TitleNum", "v55TitleDue", "v55EmissionDate", "v61ExNotes", "v68VpoCnpj", "v68VpoPlates", "v68VpoDetails"].forEach(function(id) {
          var el = document.getElementById(id);
          if (el) el.value = "";
        });
        var fiVpo = document.getElementById("v68VpoFileInput");
        if (fiVpo) fiVpo.value = "";
        updateVpoPlatesCountBadgeV68();
        renderVpoAttachmentStatusV68();
        syncDynamicUnitValueLabel();

        renderWizardStep();
        var ov = document.getElementById("modalOverlay");
        if (ov) ov.style.display = "flex";
      };

      window.onModalProductChange = function() {
        var raw = prodSel ? prodSel.value : "";
        if (!raw) {
          if (servSel) servSel.innerHTML = "";
          if (terSel) { terSel.disabled = false; terSel.value = ""; terSel.classList.remove("v62-locked-select"); }
          if (currentWizardStep === 2) renderWizardStep();
          return;
        }
        var prod = normalizeProduct(raw);
        var opts = (prod === "PEDÁGIO")
          ? ["Isenção", "Exceção VPO", "Contestação", "Cobrança fora da TAG", "Rastreamento TAG", "Erro de integração"]
          : (prod === "MANUTENÇÃO")
            ? ["Layout XML", "Correção/Liberação de tela"]
            : (prod === "PLATAFORMA")
              ? ["Correção/Liberação de tela"]
              : ["Isenção", "Rastreamento cartão", "Correção/Liberação de tela", "Erro de integração"];

        if (servSel) {
          servSel.innerHTML = '<option value="">Selecione...</option>' +
            opts.map(function(o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
          servSel.value = "";
        }
        if (terSel) { terSel.disabled = false; terSel.value = ""; terSel.classList.remove("v62-locked-select"); }
        syncExemptionTypeOptionsByProduct(prod, false);
        if (currentWizardStep === 2) renderWizardStep();
      };

      window.onModalServiceChange = function() {
        var prod = normalizeProduct(prodSel?.value || "PEDÁGIO");
        var serv = servSel?.value || "";
        if (terSel) {
          if (serv === "Isenção") {
            terSel.value = "Financeiro";
            terSel.disabled = true;
            terSel.classList.add("v62-locked-select");
          } else if (serv === "Exceção VPO") {
            terSel.value = "MoveMais";
            terSel.disabled = true;
            terSel.classList.add("v62-locked-select");
          } else {
            terSel.disabled = false;
            terSel.classList.remove("v62-locked-select");
            if (serv) {
              terSel.value = getResponsibleSector(prod, serv) || (prod === "PEDÁGIO" ? "MoveMais" : "T.I");
            }
          }
        }
        if (serv === "Isenção") {
          syncExemptionTypeOptionsByProduct(prod, false);
        }
        var fixedDays = getFixedPartnerSla(prod, serv);
        if (fixedDays && retInp && serv !== "Exceção VPO") {
          retInp.value = formatDateInput(serv === "Cobrança fora da TAG" ? addBusinessDays(new Date(), fixedDays) : addCalendarDays(new Date(), fixedDays));
          retInp.readOnly = true;
        } else if (retInp) {
          retInp.readOnly = false;
          retInp.value = "";
        }
      };

      var _origSendMutationV62 = sendMutationToSheet;
      sendMutationToSheet = function(actionType, ticketData, isRetry) {
        if (ticketData && (isRetry || ticketData.openingEmailsDispatched || ticketData.emailSentAt)) {
          var prevCliChk = document.getElementById("modalNotifyClientCheck");
          var prevParChk = document.getElementById("modalNotifyPartnerCheck");
          var cState = prevCliChk ? prevCliChk.checked : false;
          var pState = prevParChk ? prevParChk.checked : false;
          if (prevCliChk) prevCliChk.checked = false;
          if (prevParChk) prevParChk.checked = false;
          try {
            return _origSendMutationV62(actionType, ticketData, isRetry);
          } finally {
            if (prevCliChk) prevCliChk.checked = cState;
            if (prevParChk) prevParChk.checked = pState;
          }
        }
        return _origSendMutationV62(actionType, ticketData, isRetry);
      };

      function dispatchToBackend(payload) {
        var tid = String(payload.id || (payload.ticket && payload.ticket.id) || "").trim();
        if (tid && inFlightMutations[tid]) return inFlightMutations[tid];
        payload.apiKey = typeof API_KEY !== "undefined" ? API_KEY : "";
        payload.cc = CC_MANAGER;
        payload.webappUrl = GOOGLE_SCRIPT_URL;
        if (typeof setSyncBadge === "function") setSyncBadge("syncing", "⏳ Sincronizando...");

        var reqPromise = fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        })
        .then(function(res) { return res.text(); })
        .then(function(raw) {
          var parsed = null;
          try { parsed = JSON.parse(raw); } catch (e) {}
          if (parsed && parsed.status === "error") throw new Error(parsed.message || "Erro no Apps Script");
          if (tid) {
            if (payload.action === "create" && typeof getKnownSheetIds === "function" && typeof saveKnownSheetIds === "function") {
              var k = getKnownSheetIds();
              k[tid] = true;
              saveKnownSheetIds(k);
            }
            if (typeof getPendingOps === "function" && typeof savePendingOps === "function") {
              var ops = getPendingOps();
              if (ops[tid]) { delete ops[tid]; savePendingOps(ops); }
            }
            if (parsed && (parsed.clientThreadId || parsed.financeThreadId || parsed.partnerThreadId || parsed.approvalStatus || parsed.vpoStatus || parsed.description)) {
              var metaPatch = {};
              if (parsed.clientThreadId) metaPatch.clientThreadId = parsed.clientThreadId;
              if (parsed.financeThreadId) metaPatch.financeThreadId = parsed.financeThreadId;
              if (parsed.partnerThreadId) metaPatch.partnerThreadId = parsed.partnerThreadId;
              if (parsed.approvalStatus) metaPatch.approvalStatus = parsed.approvalStatus;
              if (parsed.vpoStatus) metaPatch.vpoStatus = parsed.vpoStatus;
              if (parsed.description) metaPatch.description = parsed.description;
              saveExMeta(tid, metaPatch);
              allTickets = allTickets.map(function(tk) { return tk.id === tid ? Object.assign({}, tk, metaPatch) : tk; });
              saveStoredTickets();
              renderAll();
              if (activeSelectedTicket && activeSelectedTicket.id === tid && document.getElementById("drawerOverlay")?.style.display === "flex") {
                var updatedActive = allTickets.find(function(x) { return x.id === tid; });
                if (updatedActive) window.openDrawer(updatedActive, true);
              }
            }
          }
          if (typeof setSyncBadge === "function") setSyncBadge("", "↻ ● Sincronizado");
          return raw;
        })
        .catch(function(err) {
          console.warn("Envio pendente:", err);
          if (typeof setSyncBadge === "function") setSyncBadge("offline", "↻ ● Pendente");
        });

        if (tid) {
          inFlightMutations[tid] = reqPromise.finally(function() { delete inFlightMutations[tid]; });
          return inFlightMutations[tid];
        }
        return reqPromise;
      }

      window.v55SubmitDemand = function(e) {
        if (e) {
          e.preventDefault();
          if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        }
        if (currentWizardStep < 4) {
          if (validateWizardStep(currentWizardStep)) {
            currentWizardStep = Math.min(4, currentWizardStep + 1);
            renderWizardStep();
          }
          return false;
        }
        if (!validateWizardStep(1) || !validateWizardStep(2) || !validateWizardStep(3)) return false;
        if (isSubmittingDemand) return false;

        isSubmittingDemand = true;
        try {
          var cVal = (clientInp?.value || "").trim();
          var exactCli = findExactClientByName(cVal);
          var lockedCid = (clientIdLockedInp?.value || (exactCli ? exactCli.id : "") || "").trim();
          var pVal = (protoInp?.value || "").trim();
          var tVal = (contactInp?.value || "").trim();
          var oVal = cleanOperatorName(opSel?.value || (typeof getActiveOperator === "function" ? getActiveOperator() : "Leandro"));
          var opStyle = getOperatorStyle(oVal);
          var prod = normalizeProduct(prodSel?.value || "PEDÁGIO");
          var serv = (servSel?.value || "").trim();
          var isEx = (serv === "Isenção");
          var isVpo = (serv === "Exceção VPO");
          var eVal = parseEmailList(emailInp?.value || "").join(", ");

          var now = new Date();
          var stamp = formatNowBRStamp();

          if (isEx) {
            var exType = (exTypeEl?.value || "").trim();
            var titleIssued = (titleIssuedEl?.value || "").trim();
            var unitStr = (unitValEl?.value || "").trim();
            var qty = (qtyEl?.value || "1").trim();
            var valStr = (totalValEl?.value || "").trim();
            var titleNum = (document.getElementById("v55TitleNum")?.value || "").trim();
            var titleDue = (document.getElementById("v55TitleDue")?.value || "").trim();
            var emissionDate = (document.getElementById("v55EmissionDate")?.value || "").trim();
            var exNotes  = (document.getElementById("v61ExNotes")?.value || "").trim();

            var exDescParts = [];
            if (titleIssued === "SIM") {
              exDescParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 2000)) + " - " + oVal + " • E-mail]: E-mail de solicitação de isenção enviado para Gestão e Financeiro" + (titleNum ? (" (Título " + titleNum + ")") : "") + ".");
            }
            if (eVal) {
              exDescParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 1000)) + " - " + oVal + " • E-mail]: Confirmação de protocolo enviada para o cliente.");
            }
            if (exNotes) {
              exDescParts.push("[" + stamp + " - " + oVal + " • Nota]: " + exNotes);
            }
            var baseObs = exDescParts.join("\n\n");
            var initLogs = [];

            var newRec = {
              id: "REC-" + String(Date.now()).slice(-6) + "-" + Math.floor(100 + Math.random() * 899),
              mes: getCurrentMonthKey(),
              operator: oVal,
              operatorColor: opStyle.color,
              product: prod,
              client: cVal,
              clientId: lockedCid,
              contact: tVal,
              clientEmail: eVal,
              emailCc: CC_MANAGER,
              ipProtocol: pVal,
              solicitacao: "Isenção",
              terceiro: "Financeiro",
              exemptionType: exType,
              titleIssued: titleIssued,
              unitValue: unitStr,
              qty: qty,
              value: valStr,
              invoiceTitle: titleIssued === "SIM" ? titleNum : "",
              titleDueDate: titleIssued === "SIM" ? formatOnlyDateBR(titleDue) : "",
              titleEmissionDate: titleIssued === "NAO" ? formatOnlyDateBR(emissionDate) : "",
              approvalStatus: titleIssued === "SIM" ? "WAITING_APPROVAL" : "",
              approvalSentAt: titleIssued === "SIM" ? now.toISOString() : "",
              financeSentAt: titleIssued === "SIM" ? now.toISOString() : "",
              exemptConfirmed: false,
              openingEmailsDispatched: true,
              autoEmailSubject: "",
              bitrixLink: "",
              emailSentAt: now.toISOString(),
              emailSentBy: oVal,
              partnerNotifiedAt: titleIssued === "SIM" ? now.toISOString() : "",
              emailHistoryLogs: initLogs,
              status: "Em andamento",
              startDate: stamp,
              endDate: "",
              durationDays: null,
              returnDate: titleIssued === "SIM" ? formatOnlyDateBR(titleDue) : formatOnlyDateBR(emissionDate),
              description: baseObs,
              updatedAt: now.toISOString()
            };

            saveExMeta(newRec.id, {
              exemptionType: newRec.exemptionType,
              titleIssued: newRec.titleIssued,
              unitValue: newRec.unitValue,
              qty: newRec.qty,
              value: newRec.value,
              invoiceTitle: newRec.invoiceTitle,
              titleDueDate: newRec.titleDueDate,
              clientId: newRec.clientId,
              titleEmissionDate: newRec.titleEmissionDate,
              approvalStatus: newRec.approvalStatus,
              approvalSentAt: newRec.approvalSentAt,
              emailHistoryLogs: initLogs,
              exemptConfirmed: false
            });

            allTickets.unshift(newRec);
            saveStoredTickets();
            registerPendingOp("create", newRec);

            dispatchToBackend({
              action: "create",
              id: newRec.id,
              ticket: newRec,
              sendOpeningEmails: true,
              notifyClient: true,
              notifyPartner: (titleIssued === "SIM"),
              sendClientRegisteredEmail: true,
              sendFinanceExemptionEmail: (titleIssued === "SIM")
            });

            document.getElementById("modalOverlay").style.display = "none";
            renderAll();
            window.openDrawer(newRec, true);
            showToast(titleIssued === "SIM" ? "Enviada ao Financeiro (c/ Gestor em cópia)!" : "Demanda registrada.");
            return false;
          }

          if (isVpo) {
            var vpoCnpjVal = formatCnpjMaskV68(document.getElementById("v68VpoCnpj")?.value || "");
            var normPlatesArr = normalizePlatesListV68(document.getElementById("v68VpoPlates")?.value || "");
            var vpoPlatesStr = normPlatesArr.join(", ");
            var vpoExtra = (document.getElementById("v68VpoDetails")?.value || "").trim();
            var attPayload = vpoAttachmentState ? {
              name: vpoAttachmentState.name,
              mimeType: vpoAttachmentState.mimeType,
              base64: vpoAttachmentState.base64
            } : null;
            var attNameStr = attPayload ? attPayload.name : "";

            var vpoDescParts = [];
            vpoDescParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 2000)) + " - " + oVal + " • E-mail]: Exceção de VPO encaminhada à MoveMais" + (attNameStr ? " (com arquivo em anexo)." : "."));
            if (eVal) {
              vpoDescParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 1000)) + " - " + oVal + " • E-mail]: Confirmação de protocolo enviada para o cliente.");
            }
            if (vpoExtra) {
              vpoDescParts.push("[" + stamp + " - " + oVal + " • Nota]: " + vpoExtra);
            }
            var vpoObs = vpoDescParts.join("\n\n");
            var vpoLogs = [];

            var vpoRec = {
              id: "REC-" + String(Date.now()).slice(-6) + "-" + Math.floor(100 + Math.random() * 899),
              mes: getCurrentMonthKey(),
              operator: oVal,
              operatorColor: opStyle.color,
              product: "PEDÁGIO",
              client: cVal,
              clientId: lockedCid,
              contact: tVal,
              clientEmail: eVal,
              emailCc: CC_MANAGER,
              ipProtocol: pVal,
              solicitacao: "Exceção VPO",
              terceiro: "MoveMais",
              vpoCnpj: vpoCnpjVal,
              vpoPlates: vpoPlatesStr,
              vpoAttachmentName: attNameStr,
              vpoStatus: "WAITING_PARTNER",
              openingEmailsDispatched: true,
              autoEmailSubject: "",
              bitrixLink: "",
              emailSentAt: now.toISOString(),
              emailSentBy: oVal,
              partnerNotifiedAt: now.toISOString(),
              emailHistoryLogs: vpoLogs,
              status: "Em andamento",
              startDate: stamp,
              endDate: "",
              durationDays: null,
              returnDate: "A definir",
              description: vpoObs,
              updatedAt: now.toISOString()
            };

            saveExMeta(vpoRec.id, {
              clientId: lockedCid,
              vpoCnpj: vpoCnpjVal,
              vpoPlates: vpoPlatesStr,
              vpoAttachmentName: attNameStr,
              vpoStatus: "WAITING_PARTNER",
              emailHistoryLogs: vpoLogs
            });

            allTickets.unshift(vpoRec);
            saveStoredTickets();
            registerPendingOp("create", vpoRec);

            dispatchToBackend({
              action: "create",
              id: vpoRec.id,
              ticket: vpoRec,
              sendOpeningEmails: true,
              notifyClient: true,
              notifyPartner: true,
              vpoAttachment: attPayload,
              vpoExtraNotes: vpoExtra
            });

            vpoAttachmentState = null;
            document.getElementById("modalOverlay").style.display = "none";
            renderAll();
            window.openDrawer(vpoRec, true);
            showToast("Exceção VPO enviada à MoveMais e cliente avisado!");
            return false;
          }

          var isTI = String(terSel?.value || "").trim().toUpperCase() === "T.I";
          var linkVal = isTI ? (linkInp?.value || "").trim() : "";
          var descVal = (descInp?.value || "").trim();
          var targetThird = terSel?.value || getResponsibleSector(prod, serv) || "MoveMais";

          var otherLogs = [];
          var isStructuredExt = (serv === "Contestação" || serv === "Cobrança fora da TAG");
          if (!isStructuredExt) {
            var genParts = [];
            if (!isTI) {
              genParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 2000)) + " - " + oVal + " • E-mail]: " + serv + " encaminhada por e-mail para " + targetThird + ".");
            }
            if (eVal) {
              genParts.push("[" + formatNowBRStamp(new Date(now.getTime() + 1000)) + " - " + oVal + " • E-mail]: Confirmação de protocolo enviada para o cliente.");
            }
            if (descVal) {
              genParts.push("[" + stamp + " - " + oVal + " • Nota]: " + descVal);
            }
            descVal = genParts.join("\n\n");
          }

          var otherRec = {
            id: "REC-" + String(Date.now()).slice(-6) + "-" + Math.floor(100 + Math.random() * 899),
            mes: getCurrentMonthKey(),
            operator: oVal,
            operatorColor: opStyle.color,
            product: prod,
            client: cVal,
            clientId: lockedCid,
            contact: tVal,
            clientEmail: eVal,
            emailCc: CC_MANAGER,
            ipProtocol: pVal,
            solicitacao: serv,
            terceiro: targetThird,
            bitrixLink: linkVal,
            autoEmailSubject: "",
            openingEmailsDispatched: true,
            emailSentAt: eVal ? now.toISOString() : "",
            emailSentBy: eVal ? oVal : "",
            partnerNotifiedAt: !isTI ? now.toISOString() : "",
            emailHistoryLogs: otherLogs,
            status: "Em andamento",
            startDate: stamp,
            endDate: "",
            durationDays: null,
            returnDate: formatOnlyDateBR(retInp?.value) || getOfficialDeadline({ product: prod, solicitacao: serv, startDate: stamp }) || "A definir",
            description: descVal,
            updatedAt: now.toISOString()
          };

          saveExMeta(otherRec.id, { clientId: lockedCid, emailHistoryLogs: otherLogs });
          allTickets.unshift(otherRec);
          saveStoredTickets();
          registerPendingOp("create", otherRec);
          dispatchToBackend({
            action: "create",
            id: otherRec.id,
            ticket: otherRec,
            sendOpeningEmails: true,
            notifyClient: !!eVal,
            notifyPartner: !isTI
          });

          document.getElementById("modalOverlay").style.display = "none";
          renderAll();
          window.openDrawer(otherRec, true);
          showToast("Demanda registrada.");
        } finally {
          isSubmittingDemand = false;
        }
        return false;
      };

      window.handleSaveDemandForm = window.v55SubmitDemand;
      form.addEventListener("submit", window.v55SubmitDemand, true);

      window.v55ConfirmFinanceSend = function() {
        if (!activeSelectedTicket) return;
        var t = applyExMetaToTicket(activeSelectedTicket);
        var typedTitle = (document.getElementById("v55DrawerTitleNum")?.value || "").trim();
        if (!typedTitle && !t.invoiceTitle) {
          showToast("Digite o número do título gerado antes de enviar.", true);
          document.getElementById("v55DrawerTitleNum")?.focus();
          return;
        }
        if (typedTitle) t.invoiceTitle = typedTitle;

        var now = new Date();
        var opClean = cleanOperatorName(getActiveOperator());
        t.titleIssued = "SIM";
        t.approvalStatus = "WAITING_APPROVAL";
        t.approvalSentAt = now.toISOString();
        t.financeSentAt = now.toISOString();
        t.partnerNotifiedAt = now.toISOString();
        t.updatedAt = now.toISOString();

        appendEmailLogToTicket(
          t,
          "E-mail enviado ao Financeiro",
          "Título " + t.invoiceTitle + " informado e enviado para aprovação e baixa.",
          opClean
        );

        saveExMeta(t.id, {
          titleIssued: "SIM",
          invoiceTitle: t.invoiceTitle,
          approvalStatus: "WAITING_APPROVAL",
          approvalSentAt: t.approvalSentAt,
          financeSentAt: t.financeSentAt,
          emailHistoryLogs: t.emailHistoryLogs
        });
        allTickets = allTickets.map(function(x) { return x.id === t.id ? t : x; });
        saveStoredTickets();
        registerPendingOp("update", t);

        dispatchToBackend({
          action: "update",
          id: t.id,
          ticket: t,
          notifyPartner: true,
          sendFinanceExemptionEmail: true
        });

        showToast("Enviado ao Financeiro (c/ Gestor em cópia)!");
        renderAll();
        window.openDrawer(t, true);
      };

      window.v55CompleteExemption = function() {
        if (!activeSelectedTicket) return;
        var t = applyExMetaToTicket(activeSelectedTicket);
        if (t.status === "Concluído") return;

        if (!isExemptionTitleGenerated(t)) {
          showToast("Gere e informe o título antes de encerrar a isenção.", true);
          return;
        }

        var typedTitle = (document.getElementById("v55DrawerTitleNum")?.value || "").trim();
        if (typedTitle && !t.invoiceTitle) t.invoiceTitle = typedTitle;

        var now = new Date();
        var nowStr = formatNowBRStamp();
        var start = parseDateBR(t.startDate);
        var diffDays = start ? parseFloat(Math.max(0.1, (now - start) / 86400000).toFixed(1)) : 0.1;
        var opClean = cleanOperatorName(t.operator || getActiveOperator());
        var finalMsg = window.v55BuildClientFinalizedEmail(t);

        t.exemptConfirmed = true;
        t.status = "Concluído";
        t.endDate = nowStr;
        t.durationDays = diffDays;
        t.resolutionMessage = finalMsg;
        t.emailSentAt = now.toISOString();
        t.emailSentBy = opClean;
        t.updatedAt = now.toISOString();

        appendEmailLogToTicket(t, "Confirmação de isenção enviada ao cliente", finalMsg, opClean);

        saveExMeta(t.id, {
          invoiceTitle: t.invoiceTitle,
          exemptConfirmed: true,
          emailHistoryLogs: t.emailHistoryLogs
        });
        allTickets = allTickets.map(function(x) { return x.id === t.id ? t : x; });
        saveStoredTickets();
        registerPendingOp("update", t);

        dispatchToBackend({
          action: "update",
          id: t.id,
          ticket: t,
          sendClientEmail: true,
          sendClientFinalEmail: true
        });

        window.v60PlaySuccessEffect("Isenção aplicada", "Card encerrado");
        renderAll();
        window.openDrawer(t, true);
      };


      // -----------------------------------------------------------------------
      // N) CENTRAL DE NOTIFICAÇÕES DA EQUIPE (VISÍVEL PARA TODOS OS USUÁRIOS)
      // -----------------------------------------------------------------------
      var notifFilterMode = "ALL";
      var SEEN_NOTIF_SIGNATURES_KEY = "truckpag_seen_notif_sigs_v68";
      var lastKnownWorkflowStates = {};

      (allTickets || []).forEach(function(tk) {
        if (tk && tk.id) {
          lastKnownWorkflowStates[tk.id] = [tk.status || "", tk.approvalStatus || "", tk.vpoStatus || ""].join("|");
        }
      });

      function getSeenNotifMap() {
        try {
          var raw = localStorage.getItem(SEEN_NOTIF_SIGNATURES_KEY);
          return raw ? (JSON.parse(raw) || {}) : {};
        } catch (e) { return {}; }
      }
      function saveSeenNotifMap(m) {
        try { localStorage.setItem(SEEN_NOTIF_SIGNATURES_KEY, JSON.stringify(m)); } catch (e) {}
      }

      function collectPlatformNotifications() {
        var todayBR = formatOnlyDateBR(new Date().toISOString().slice(0, 10));
        var items = [];
        var list = (allTickets || []).map(applyExMetaToTicket);

        list.forEach(function(t) {
          if (!t || !t.id) return;

          if (t.status === "Concluído") {
            var isAutoIsencao = (t.solicitacao === "Isenção") &&
              (String(t.approvalStatus || "").toUpperCase() === "COMPLETED" || /Retorno automático|Financeiro • E-mail/i.test(String(t.description || "")));
            var isAutoVpo = (t.solicitacao === "Exceção VPO") &&
              (String(t.vpoStatus || "").toUpperCase() === "COMPLETED" || /MoveMais • E-mail|confirmação de exceção VPO enviada automaticamente/i.test(String(t.description || "")));

            if (isAutoIsencao || isAutoVpo) {
              var endDt = parseDateBR(t.endDate || t.updatedAt);
              var ageMs = endDt ? (Date.now() - endDt.getTime()) : 0;
              if (!endDt || ageMs <= 7 * 24 * 3600 * 1000) {
                items.push({
                  id: t.id,
                  sig: t.id + "|AUTODONE|" + (t.endDate || ""),
                  ticket: t,
                  priority: 2,
                  category: "AUTODONE",
                  isAutoDone: true,
                  isOperatorAction: false,
                  isFlow: false,
                  tagClass: "ok",
                  tagText: isAutoVpo ? "Exceção VPO Concluída ✓" : "Isenção Aplicada ✓",
                  desc: isAutoVpo
                    ? ("Finalizada automaticamente • MoveMais confirmou sucesso (CNPJ " + (t.vpoCnpj || "-") + ") e cliente foi notificado.")
                    : ("Finalizada automaticamente • Baixa confirmada no título " + (t.invoiceTitle || "-") + " (" + (t.value || "-") + ") e cliente notificado."),
                  timeLabel: formatDateDisplay(t.endDate || t.updatedAt)
                });
              }
            }
            return;
          }

          if (t.status === "Em andamento") {
            var deadlineCls = classifyOpenTicketDeadline(t, todayBR);
            var targetDate = getTicketTargetDateBR(t) || "A definir";

            if (t.solicitacao === "Exceção VPO") {
              var vStg = getVpoWorkflowStage(t);
              if (vStg === "NEEDS_OPERATOR_ACTION") {
                items.push({
                  id: t.id,
                  sig: t.id + "|VPO_OBS|" + (t.updatedAt || ""),
                  ticket: t,
                  priority: 1,
                  category: "ACTION",
                  isAutoDone: false,
                  isOperatorAction: true,
                  isFlow: false,
                  tagClass: "orange",
                  tagText: "MoveMais • Pendente Operador",
                  desc: "MoveMais retornou com observação/pendência (CNPJ " + (t.vpoCnpj || "-") + ") • E-mail ao cliente retido aguardando operador.",
                  timeLabel: formatDateDisplay(t.updatedAt || t.startDate)
                });
                return;
              }

              items.push({
                id: t.id,
                sig: t.id + "|VPO_WAIT",
                ticket: t,
                priority: 5,
                category: "FLOWS",
                isAutoDone: false,
                isOperatorAction: false,
                isFlow: true,
                tagClass: "info",
                tagText: "Exceção VPO • MoveMais",
                desc: "Aguardando retorno da MoveMais no e-mail (CNPJ " + (t.vpoCnpj || "-") + ").",
                timeLabel: "Aberto: " + formatOnlyDateBR(t.startDate)
              });
              return;
            }

            if (t.solicitacao === "Isenção") {
              var stg = getExemptionWorkflowStage(t);
              if (stg === "REJECTED") {
                items.push({
                  id: t.id,
                  sig: t.id + "|REJ",
                  ticket: t,
                  priority: 1,
                  category: "ACTION",
                  isAutoDone: false,
                  isOperatorAction: true,
                  isFlow: false,
                  tagClass: "danger",
                  tagText: "Isenção Recusada",
                  desc: formatExemptionTariffLabel(t.exemptionType) + " (" + (t.value || "-") + ") • Recusa registrada no e-mail.",
                  timeLabel: formatDateDisplay(t.approvedAt || t.updatedAt || t.startDate)
                });
                return;
              }

              if (stg === "WAITING_TITLE") {
                var emitUrgent = (deadlineCls === "overdue" || deadlineCls === "today");
                items.push({
                  id: t.id,
                  sig: t.id + "|WTITLE|" + deadlineCls,
                  ticket: t,
                  priority: emitUrgent ? 1 : 6,
                  category: emitUrgent ? "ACTION" : "FLOWS",
                  isAutoDone: false,
                  isOperatorAction: emitUrgent,
                  isFlow: !emitUrgent,
                  tagClass: deadlineCls === "overdue" ? "danger" : (deadlineCls === "today" ? "warn" : "info"),
                  tagText: deadlineCls === "overdue" ? "Emissão Atrasada" : (deadlineCls === "today" ? "Emitir Título Hoje" : "Aguarda Título"),
                  desc: "Informar nº do título (" + (t.value || "-") + ") • Emissão: " + (t.titleEmissionDate || targetDate),
                  timeLabel: t.titleEmissionDate || targetDate
                });
                return;
              }

              if (stg === "WAITING_APPROVAL") {
                var mgrUrgent = (deadlineCls === "overdue" || deadlineCls === "today");
                items.push({
                  id: t.id,
                  sig: t.id + "|WMGR|" + deadlineCls,
                  ticket: t,
                  priority: mgrUrgent ? 2 : 4,
                  category: mgrUrgent ? "ACTION" : "FLOWS",
                  isAutoDone: false,
                  isOperatorAction: mgrUrgent,
                  isFlow: true,
                  tagClass: mgrUrgent ? "danger" : "warn",
                  tagText: "Aguardando aprovação",
                  desc: "Título " + (t.invoiceTitle || "-") + " (" + (t.value || "-") + ") • Aguardando aprovação no e-mail.",
                  timeLabel: "Venc.: " + (t.titleDueDate || targetDate)
                });
                return;
              }

              if (stg === "APPROVED_IN_FINANCE") {
                var finUrgent = (deadlineCls === "overdue" || deadlineCls === "today");
                items.push({
                  id: t.id,
                  sig: t.id + "|WFIN|" + (t.approvedAt || ""),
                  ticket: t,
                  priority: finUrgent ? 2 : 3,
                  category: "FLOWS",
                  isAutoDone: false,
                  isOperatorAction: finUrgent,
                  isFlow: true,
                  tagClass: "ok",
                  tagText: "Aprovada / No Financeiro",
                  desc: "Aprovação lida • Aguardando confirmação 'Isenção aplicada' do Financeiro (Título " + (t.invoiceTitle || "-") + ").",
                  timeLabel: formatDateDisplay(t.approvedAt || t.updatedAt)
                });
                return;
              }
            }

            if (deadlineCls === "overdue") {
              items.push({
                id: t.id,
                sig: t.id + "|OVERDUE",
                ticket: t,
                priority: 1,
                category: "ACTION",
                isAutoDone: false,
                isOperatorAction: true,
                isFlow: false,
                tagClass: "danger",
                tagText: "Prazo Atrasado",
                desc: getDisplaySolicitation(t) + " • " + getTicketThird(t) + " • Prazo era " + targetDate,
                timeLabel: "Aberto: " + formatOnlyDateBR(t.startDate)
              });
            } else if (deadlineCls === "today") {
              items.push({
                id: t.id,
                sig: t.id + "|TODAY",
                ticket: t,
                priority: 2,
                category: "ACTION",
                isAutoDone: false,
                isOperatorAction: true,
                isFlow: false,
                tagClass: "warn",
                tagText: "Vence Hoje",
                desc: getDisplaySolicitation(t) + " • " + getTicketThird(t) + " • Retorno previsto hoje (" + targetDate + ")",
                timeLabel: "Hoje"
              });
            }
          }
        });

        items.sort(function(a, b) {
          if (a.priority !== b.priority) return a.priority - b.priority;
          var da = parseDateBR(a.ticket.endDate || a.ticket.updatedAt || a.ticket.startDate);
          var db = parseDateBR(b.ticket.endDate || b.ticket.updatedAt || b.ticket.startDate);
          return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
        });

        return items;
      }

      function updateNotificationBellUI() {
        var badgeEl = document.getElementById("v64NotifBadge");
        var pulseEl = document.getElementById("v64NotifPulse");
        var subEl   = document.getElementById("v64NotifSubSummary");
        var listEl  = document.getElementById("v64NotifList");
        if (!badgeEl || !listEl) return;

        var allNotifs = collectPlatformNotifications();
        var seenMap = getSeenNotifMap();

        var actionItems   = allNotifs.filter(function(n) { return n.isOperatorAction; });
        var autoDoneItems = allNotifs.filter(function(n) { return n.isAutoDone; });
        var unseenAutoDone = autoDoneItems.filter(function(n) { return !seenMap[n.sig]; });
        var flowItems     = allNotifs.filter(function(n) { return n.isFlow; });

        var badgeTotal = actionItems.length + unseenAutoDone.length + flowItems.length;

        if (badgeTotal > 0) {
          badgeEl.style.display = "inline-flex";
          badgeEl.textContent = badgeTotal > 99 ? "99+" : String(badgeTotal);
          badgeEl.classList.toggle("is-urgent", actionItems.length > 0);
          badgeEl.classList.toggle("is-success-badge", actionItems.length === 0 && unseenAutoDone.length > 0);
        } else {
          badgeEl.style.display = "none";
        }

        if (pulseEl) {
          pulseEl.style.display = (unseenAutoDone.length > 0 || actionItems.some(function(a) { return !seenMap[a.sig]; })) ? "block" : "none";
        }

        if (subEl) {
          subEl.textContent = autoDoneItems.length + " concluída(s) auto • " + actionItems.length + " pendente(s) • Visível p/ toda a equipe";
        }

        var tabsWrap = document.getElementById("v64NotifTabs");
        if (tabsWrap) {
          var counts = {
            ALL: allNotifs.length,
            AUTODONE: autoDoneItems.length,
            ACTION: actionItems.length,
            FLOWS: flowItems.length
          };
          var labels = { ALL: "Todas", AUTODONE: "Concluídas", ACTION: "Pendentes", FLOWS: "Em fluxo" };
          tabsWrap.querySelectorAll(".v64-notif-tab").forEach(function(btn) {
            var k = btn.getAttribute("data-nfilter");
            btn.classList.toggle("active", k === notifFilterMode);
            btn.textContent = (labels[k] || k) + " (" + (counts[k] || 0) + ")";
          });
        }

        var filtered = allNotifs.filter(function(n) {
          if (notifFilterMode === "ALL") return true;
          if (notifFilterMode === "AUTODONE") return n.isAutoDone;
          if (notifFilterMode === "ACTION") return n.isOperatorAction;
          if (notifFilterMode === "FLOWS") return n.isFlow;
          return true;
        });

        if (!filtered.length) {
          listEl.innerHTML = '<div class="v64-notif-empty">Nenhuma notificação neste filtro no momento.</div>';
          return;
        }

        listEl.innerHTML = filtered.map(function(n) {
          var protoTxt = n.ticket.ipProtocol ? ("Protocolo " + escapeHtml(n.ticket.ipProtocol)) : escapeHtml(n.ticket.id);
          var isUnseen = !seenMap[n.sig] && (n.isAutoDone || n.isOperatorAction);
          var rowExtraCls = n.isAutoDone ? " is-autodone-item" : (n.isOperatorAction ? " is-operator-pending-item" : "");
          return (
            '<div class="v64-notif-item' + rowExtraCls + '" onclick="window.v64OpenNotifTicket(\'' + escapeHtml(n.id) + '\', \'' + escapeHtml(n.sig) + '\')">' +
              '<div class="v64-notif-item-top">' +
                '<span class="v64-notif-tag ' + n.tagClass + '">' + escapeHtml(n.tagText) + (isUnseen ? ' • NOVO' : '') + '</span>' +
                renderOperatorBadgeHtml(n.ticket.operator || "-") +
              '</div>' +
              '<div class="v64-notif-client">' + escapeHtml(n.ticket.client || "Cliente") + '</div>' +
              '<div class="v64-notif-desc">' + escapeHtml(n.desc) + '</div>' +
              '<div class="v64-notif-foot">' +
                '<span>' + protoTxt + '</span>' +
                '<span>' + escapeHtml(n.timeLabel || "") + '</span>' +
              '</div>' +
            '</div>'
          );
        }).join("");
      }

      window.v68MarkAllAutoDoneSeen = function() {
        var seen = getSeenNotifMap();
        collectPlatformNotifications().forEach(function(n) {
          if (n.isAutoDone) seen[n.sig] = true;
        });
        saveSeenNotifMap(seen);
        updateNotificationBellUI();
        showToast("Concluídas automáticas marcadas como vistas.");
      };

      window.v64ToggleNotifDropdown = function(ev) {
        if (ev) ev.stopPropagation();
        var dd = document.getElementById("v64NotifDropdown");
        var btn = document.getElementById("v64NotifBtn");
        if (!dd) return;
        var willOpen = (dd.style.display !== "flex");
        dd.style.display = willOpen ? "flex" : "none";
        if (btn) btn.classList.toggle("is-open", willOpen);
        if (willOpen) {
          updateNotificationBellUI();
        }
      };

      window.v64SetNotifFilter = function(mode) {
        notifFilterMode = mode || "ALL";
        updateNotificationBellUI();
      };

      window.v64OpenNotifTicket = function(ticketId, sig) {
        if (sig) {
          var seen = getSeenNotifMap();
          seen[sig] = true;
          saveSeenNotifMap(seen);
        }
        var dd = document.getElementById("v64NotifDropdown");
        var btn = document.getElementById("v64NotifBtn");
        if (dd) dd.style.display = "none";
        if (btn) btn.classList.remove("is-open");
        var found = allTickets.find(function(x) { return String(x.id).trim() === String(ticketId).trim(); });
        if (found) window.openDrawer(found, false);
        updateNotificationBellUI();
      };

      window.v64RefreshEmailsNow = function() {
        showToast("Verificando respostas no Gmail...");
        syncFromGoogleSheets(true);
      };

      document.addEventListener("click", function(ev) {
        var wrap = document.getElementById("v64NotifWrap");
        var dd = document.getElementById("v64NotifDropdown");
        var btn = document.getElementById("v64NotifBtn");
        if (dd && dd.style.display === "flex" && wrap && !wrap.contains(ev.target)) {
          dd.style.display = "none";
          if (btn) btn.classList.remove("is-open");
        }
      });

      document.addEventListener("keydown", function(ev) {
        if (ev.key === "Escape") {
          var dd = document.getElementById("v64NotifDropdown");
          var btn = document.getElementById("v64NotifBtn");
          if (dd && dd.style.display === "flex") {
            dd.style.display = "none";
            if (btn) btn.classList.remove("is-open");
          }
        }
      });

      var _origRenderAllForNotif = window.renderAll;
      window.renderAll = function() {
        _origRenderAllForNotif();
        try {
          (allTickets || []).forEach(function(tk) {
            if (!tk || !tk.id) return;
            var curSnap = [tk.status || "", tk.approvalStatus || "", tk.vpoStatus || ""].join("|");
            var prevSnap = lastKnownWorkflowStates[tk.id];
            if (prevSnap && prevSnap !== curSnap) {
              if (tk.solicitacao === "Isenção") {
                var upSt = String(tk.approvalStatus || "").toUpperCase();
                if ((upSt === "APPROVED" || upSt === "WAITING_FINANCE_REPLY") && prevSnap.indexOf("APPROVED") === -1) {
                  showToast("🔔 Aprovação lida (" + (tk.client || "Isenção") + ")! Status: Aprovada / No Financeiro.");
                } else if (tk.status === "Concluído" && prevSnap.indexOf("Concluído") === -1) {
                  showToast("✓ Isenção aplicada (" + (tk.client || "") + ")! Card encerrado e cliente avisado.");
                }
              } else if (tk.solicitacao === "Exceção VPO") {
                var vSt = String(tk.vpoStatus || "").toUpperCase();
                if (tk.status === "Concluído" && prevSnap.indexOf("Concluído") === -1) {
                  showToast("✓ MoveMais concluiu Exceção VPO (" + (tk.client || "") + ")! Cliente avisado e card encerrado.");
                } else if (vSt === "NEEDS_OPERATOR_ACTION" && prevSnap.indexOf("NEEDS_OPERATOR_ACTION") === -1) {
                  showToast("⚠ MoveMais retornou com observação em " + (tk.client || "Exceção VPO") + "! Pendente operador.", true);
                }
              }
            }
            lastKnownWorkflowStates[tk.id] = curSnap;
          });
          updateNotificationBellUI();
        } catch (eNotif) {}
      };
      renderAll = window.renderAll;

      setInterval(function() {
        var modalOpen = document.getElementById("modalOverlay")?.style.display === "flex";
        var editOpen = document.getElementById("drawerEditForm")?.style.display === "flex";
        if (modalOpen || editOpen || isSyncingNow) return;
        var hasActiveEmailFlow = (allTickets || []).some(function(tk) {
          if (!tk || tk.status !== "Em andamento") return false;
          if (tk.solicitacao === "Isenção" && !!tk.financeSentAt) return true;
          if (tk.solicitacao === "Exceção VPO" && !!tk.partnerNotifiedAt) return true;
          return false;
        });
        if (hasActiveEmailFlow) {
          syncFromGoogleSheets(false);
        }
      }, 25000);

      renderAll();
    })();
  
(function() {
  function getLoggedOperatorClean() {
    var raw = typeof getActiveOperator === "function" ? getActiveOperator() : "Leandro";
    return typeof window.v61CleanOperatorName === "function"
      ? window.v61CleanOperatorName(raw)
      : String(raw || "Leandro").trim();
  }

  function renderSubtlePartnerHtml(partnerName) {
    var p = String(partnerName || "-").trim() || "-";
    return '<span class="v70-partner-subtle">' + escapeHtml(p) + '</span>';
  }

  // Topbar icon-only sync badge helper
  var _origSetSyncBadge = window.setSyncBadge;
  window.setSyncBadge = function(state, text) {
    if (typeof _origSetSyncBadge === "function") _origSetSyncBadge(state, text);
    var ind = document.getElementById("syncStatusIndicator");
    if (!ind) return;
    var isSyncing = (state === "syncing");
    var isOffline = (state === "offline");
    ind.textContent = isSyncing ? "⏳" : (isOffline ? "!" : "↻");
    ind.title = text || (isSyncing ? "Sincronizando..." : (isOffline ? "Offline / Pendente" : "Sincronizado"));
    ind.setAttribute("aria-label", ind.title);
  };

  // Topbar: mostrar Nova demanda + Operador + Notificações + Sincronização APENAS na tela Fila
  var _origSwitchTabV71 = window.switchMainTab;
  window.switchMainTab = function(tab) {
    if (typeof _origSwitchTabV71 === "function") _origSwitchTabV71(tab);
    var isQueue = (tab === "queue");
    var centerCta = document.getElementById("topbarCenterNewDemand");
    var actions = document.getElementById("operationalTopbarActions");
    if (centerCta) centerCta.style.display = isQueue ? "flex" : "none";
    if (actions) actions.style.display = isQueue ? "flex" : "none";
  };
  switchMainTab = window.switchMainTab;

  // Autoria sempre no nome do operador logado em qualquer ajuste/retorno/conclusão
  var _origFetchV71 = window.fetch;
  window.fetch = function(url, opts) {
    try {
      if (opts && typeof opts.body === "string" && opts.body.indexOf('"ticket"') !== -1) {
        var parsed = JSON.parse(opts.body);
        if (parsed && typeof parsed === "object") {
          var isCreation = (parsed.action === "create");
          var activeOp = getLoggedOperatorClean();
          var tk = parsed.ticket || {};
          var actingOp = isCreation
            ? (typeof window.v61CleanOperatorName === "function" ? window.v61CleanOperatorName(tk.operator || activeOp) : (tk.operator || activeOp))
            : activeOp;
          var opStyle = typeof window.v61GetOperatorStyle === "function"
            ? window.v61GetOperatorStyle(actingOp)
            : { color: "#10B981", bg: "rgba(16,185,129,0.14)" };

          parsed.actingOperator = actingOp;
          parsed.operatorName = actingOp;
          parsed.operatorLabel = actingOp;
          parsed.operatorColor = opStyle.color;
          parsed.operatorBadgeBg = opStyle.bg;
          parsed.senderName = "TruckPag • " + actingOp;

          if (!isCreation && (parsed.sendPartnerReturn || parsed.sendClientEmail || parsed.sendClientFinalEmail || parsed.sendFinanceExemptionEmail)) {
            tk.emailSentBy = actingOp;
          }
          parsed.ticket = tk;
          opts = Object.assign({}, opts, { body: JSON.stringify(parsed) });
        }
      }
    } catch (e) {}
    return _origFetchV71.call(this, url, opts);
  };

  var _origBuildClientFinalizedEmail = window.v55BuildClientFinalizedEmail;
  window.v55BuildClientFinalizedEmail = function(t) {
    var activeOp = getLoggedOperatorClean();
    var clone = Object.assign({}, t || {}, { operator: activeOp });
    return typeof _origBuildClientFinalizedEmail === "function"
      ? _origBuildClientFinalizedEmail(clone)
      : "";
  };

  var _origV55CompleteExemption = window.v55CompleteExemption;
  if (typeof _origV55CompleteExemption === "function") {
    window.v55CompleteExemption = function() {
      if (!window.activeSelectedTicket) return;
      var activeOp = getLoggedOperatorClean();
      var origCreator = activeSelectedTicket.operator;
      activeSelectedTicket.operator = activeOp;
      try {
        _origV55CompleteExemption();
      } finally {
        if (window.activeSelectedTicket) {
          activeSelectedTicket.operator = origCreator;
          activeSelectedTicket.emailSentBy = activeOp;
          allTickets = allTickets.map(function(x) {
            return x.id === activeSelectedTicket.id ? activeSelectedTicket : x;
          });
          if (typeof saveStoredTickets === "function") saveStoredTickets();
          window.openDrawer(activeSelectedTicket, true);
        }
      }
    };
  }

  var _origConfirmCompleteV71 = window.confirmCompleteTicket;
  if (typeof _origConfirmCompleteV71 === "function") {
    window.confirmCompleteTicket = function(e) {
      if (window.activeSelectedTicket) {
        var activeOp = getLoggedOperatorClean();
        var now = new Date();
        var stamp = String(now.getDate()).padStart(2, "0") + "/" +
                    String(now.getMonth() + 1).padStart(2, "0") + "/" +
                    now.getFullYear() + " " +
                    String(now.getHours()).padStart(2, "0") + ":" +
                    String(now.getMinutes()).padStart(2, "0") + ":" +
                    String(now.getSeconds()).padStart(2, "0");
        var resMsgVal = (document.getElementById("completeResolutionMsg")?.value || "").trim();
        var noteLine = "[" + stamp + " - " + activeOp + " • Card finalizado]: " + (resMsgVal || "Demanda concluída.");
        var curDesc = String(activeSelectedTicket.description || "").trim();
        activeSelectedTicket.description = curDesc ? (noteLine + "\n\n" + curDesc) : noteLine;
        activeSelectedTicket.emailSentBy = activeOp;
      }
      return _origConfirmCompleteV71(e);
    };
  }

  var _origHandleSaveEditV71 = window.handleSaveDrawerEdit;
  if (typeof _origHandleSaveEditV71 === "function") {
    window.handleSaveDrawerEdit = function(e) {
      var activeOp = getLoggedOperatorClean();
      var prevTicket = window.activeSelectedTicket ? Object.assign({}, window.activeSelectedTicket) : null;
      _origHandleSaveEditV71(e);
      if (prevTicket && window.activeSelectedTicket && window.activeSelectedTicket.id === prevTicket.id) {
        var changedFields = [];
        if (prevTicket.client !== activeSelectedTicket.client) changedFields.push("Cliente");
        if (prevTicket.product !== activeSelectedTicket.product) changedFields.push("Produto");
        if (prevTicket.solicitacao !== activeSelectedTicket.solicitacao) changedFields.push("Solicitação");
        if (prevTicket.terceiro !== activeSelectedTicket.terceiro) changedFields.push("Parceiro");
        if (prevTicket.returnDate !== activeSelectedTicket.returnDate) changedFields.push("Data prevista");
        if (prevTicket.clientEmail !== activeSelectedTicket.clientEmail) changedFields.push("E-mail");
        if (prevTicket.contact !== activeSelectedTicket.contact) changedFields.push("Telefone");

        if (changedFields.length > 0 && prevTicket.description === activeSelectedTicket.description) {
          var now = new Date();
          var stamp = String(now.getDate()).padStart(2, "0") + "/" +
                      String(now.getMonth() + 1).padStart(2, "0") + "/" +
                      now.getFullYear() + " " +
                      String(now.getHours()).padStart(2, "0") + ":" +
                      String(now.getMinutes()).padStart(2, "0");
          var logLine = "[" + stamp + " - " + activeOp + "]: Ajuste realizado no card (" + changedFields.join(", ") + ").";
          var cur = String(activeSelectedTicket.description || "").trim();
          activeSelectedTicket.description = cur ? (logLine + "\n\n" + cur) : logLine;
          allTickets = allTickets.map(function(x) {
            return x.id === activeSelectedTicket.id ? activeSelectedTicket : x;
          });
          if (typeof saveStoredTickets === "function") saveStoredTickets();
          if (typeof sendMutationToSheet === "function") sendMutationToSheet("update", activeSelectedTicket, false);
          window.openDrawer(activeSelectedTicket, true);
        }
      }
    };
    handleSaveDrawerEdit = window.handleSaveDrawerEdit;
  }

  // Botão "Retorno cliente" com tipos padronizados
  var RETURN_TYPES_HTML_V71 =
    '<option value="cobranca_retorno">Cobrança de retorno (Em análise no parceiro)</option>' +
    '<option value="pendencia_dados">Solicitação de dados / comprovante</option>' +
    '<option value="isencao_programada">Isenção programada (Financeiro)</option>' +
    '<option value="atualizacao_vpo">Posicionamento Exceção VPO</option>' +
    '<option value="rastreamento">Código de rastreio / envio</option>' +
    '<option value="livre">Texto personalizado</option>';

  function buildStandardReturnMessageV71(ticket, mode) {
    var t = ticket || {};
    if (mode === "cobranca_retorno") {
      return [
        "Informamos que a solicitação está em análise junto ao parceiro.",
        "",
        "Assim que recebermos um retorno, entraremos em contato para mantê-los atualizados.",
        "",
        "Agradecemos pela compreensão e permanecemos à disposição para quaisquer esclarecimentos."
      ].join("\n");
    }
    if (mode === "pendencia_dados") {
      return [
        "Recebemos um posicionamento referente à sua solicitação e, para darmos sequência junto ao parceiro, precisamos confirmar algumas informações complementares.",
        "",
        "Por gentileza, responda a este e-mail com os dados/comprovantes solicitados.",
        "",
        "Agradecemos pela compreensão e permanecemos à disposição para quaisquer esclarecimentos."
      ].join("\n");
    }
    if (mode === "isencao_programada") {
      var dt = formatOnlyDateBR(t.titleEmissionDate || t.returnDate || t.titleDueDate || "") || "próximo fechamento";
      return [
        "Informamos que sua solicitação de isenção já está registrada e programada junto ao setor Financeiro para aplicação na emissão da fatura (" + dt + ").",
        "",
        "Assim que o processamento for concluído, entraremos em contato com a confirmação.",
        "",
        "Agradecemos pela compreensão e permanecemos à disposição para quaisquer esclarecimentos."
      ].join("\n");
    }
    if (mode === "atualizacao_vpo") {
      return [
        "Recebemos um posicionamento da operadora referente à solicitação de Exceção de VPO" + (t.vpoCnpj ? (" (CNPJ " + t.vpoCnpj + ")") : "") + ":",
        "",
        "[INSERIR OBSERVAÇÃO / POSICIONAMENTO]",
        "",
        "Permanecemos à disposição para quaisquer esclarecimentos."
      ].join("\n");
    }
    if (mode === "rastreamento") {
      return [
        "Informamos a atualização logística referente à sua solicitação:",
        "",
        "Código / Previsão de entrega: [INSERIR CÓDIGO OU PREVISÃO]",
        "",
        "Permanecemos à disposição para quaisquer esclarecimentos."
      ].join("\n");
    }
    return "";
  }

  window.openPartnerReturnModal = function() {
    if (!window.activeSelectedTicket) return;
    var t = activeSelectedTicket;
    var emailEl = document.getElementById("partnerReturnClientEmail");
    if (emailEl) {
      emailEl.type = "text";
      emailEl.placeholder = "cliente@empresa.com.br, outro@empresa.com.br";
      emailEl.value = t.clientEmail || "";
    }
    var selEl = document.getElementById("partnerReturnMacroSelect");
    var lblMacro = selEl ? selEl.previousElementSibling : null;
    if (lblMacro && lblMacro.tagName === "LABEL") {
      lblMacro.textContent = "Tipo de Retorno Padronizado";
    }
    if (selEl) {
      selEl.innerHTML = RETURN_TYPES_HTML_V71;
      selEl.value = "cobranca_retorno";
    }
    var noteChk = document.getElementById("partnerReturnSaveNoteCheck");
    if (noteChk) noteChk.checked = true;

    window.applyPartnerReturnMacro();
    var ov = document.getElementById("partnerReturnModalOverlay");
    if (ov) ov.style.display = "flex";
  };
  openPartnerReturnModal = window.openPartnerReturnModal;

  window.applyPartnerReturnMacro = function() {
    if (!window.activeSelectedTicket) return;
    var sel = document.getElementById("partnerReturnMacroSelect");
    var ta = document.getElementById("partnerReturnMsgInput");
    if (!ta) return;
    var mode = sel ? (sel.value || "cobranca_retorno") : "cobranca_retorno";
    ta.value = buildStandardReturnMessageV71(activeSelectedTicket, mode);
  };
  applyPartnerReturnMacro = window.applyPartnerReturnMacro;

  var exSummaryExpandedV71 = false;
  window.v71ToggleExSummary = function() {
    exSummaryExpandedV71 = !exSummaryExpandedV71;
    var exPanel = document.getElementById("v55DrawerExemptionPanel");
    if (!exPanel) return;
    var grid = exPanel.querySelector(".exemption-summary-grid-v55");
    var btn  = document.getElementById("v71ExSummaryToggleBtn");
    if (grid) grid.classList.toggle("v71-ex-summary-grid-collapsed", !exSummaryExpandedV71);
    if (btn) btn.textContent = exSummaryExpandedV71 ? "Minimizar" : "Expandir";
  };

  // Ajustes do card lateral
  var _origOpenDrawerV71 = window.openDrawer;
  window.openDrawer = function(ticket, keepViewMode) {
    _origOpenDrawerV71(ticket, keepViewMode);
    var t = window.activeSelectedTicket;
    if (!t) return;

    document.querySelectorAll("#drawerOverlay .v62-approval-pill").forEach(function(el) { el.remove(); });
    var tabComms = document.getElementById("btnDrawerTabComms");
    if (tabComms) tabComms.style.display = "none";
    var paneComms = document.getElementById("drawerTabPaneComms");
    if (paneComms) { paneComms.style.display = "none"; paneComms.classList.remove("active"); }
    switchDrawerTabV44("resumo");

    var topPartner = document.getElementById("drawerHeaderPartnerBadge");
    if (topPartner) topPartner.innerHTML = renderSubtlePartnerHtml(getTicketThird(t));
    var gridThird = document.getElementById("drawerThirdVal");
    if (gridThird) gridThird.innerHTML = renderSubtlePartnerHtml(getTicketThird(t));

    var exPanel = document.getElementById("v55DrawerExemptionPanel");
    if (exPanel) {
      exPanel.querySelectorAll(".detail-cell").forEach(function(cell) {
        var lbl = cell.querySelector(".detail-cell-label");
        var val = cell.querySelector(".detail-cell-val");
        if (lbl && val && lbl.textContent.trim().toLowerCase() === "parceiro") {
          val.innerHTML = renderSubtlePartnerHtml(getTicketThird(t));
        }
      });
      exPanel.querySelectorAll(".v64-pipeline-card").forEach(function(pCard) { pCard.remove(); });

      var grid = exPanel.querySelector(".exemption-summary-grid-v55");
      if (grid && t.solicitacao === "Isenção") {
        var toggleRow = document.getElementById("v71ExSummaryToggleRow");
        if (!toggleRow) {
          toggleRow = document.createElement("div");
          toggleRow.id = "v71ExSummaryToggleRow";
          toggleRow.className = "v71-ex-summary-toggle-row";
          toggleRow.innerHTML =
            '<span>Dados da isenção (Tipo, Título, Valor)</span>' +
            '<button type="button" class="btn-stamp" id="v71ExSummaryToggleBtn" onclick="window.v71ToggleExSummary()">' +
              (exSummaryExpandedV71 ? "Minimizar" : "Expandir") +
            '</button>';
        }
        exPanel.insertBefore(toggleRow, grid);
        grid.classList.toggle("v71-ex-summary-grid-collapsed", !exSummaryExpandedV71);
      }
    }

    var resumoPane = document.getElementById("drawerTabPaneResumo");
    var obsContainer = document.getElementById("v61ResumoObsContainer");
    var retBar = document.getElementById("v70ResumoClientReturnBar");
    if (resumoPane && !retBar) {
      retBar = document.createElement("div");
      retBar.id = "v70ResumoClientReturnBar";
      retBar.className = "v70-resumo-actions-bar";
      retBar.innerHTML =
        '<span class="v70-resumo-actions-hint">Enviar posicionamento ou mensagem padronizada na conversa do cliente</span>' +
        '<button type="button" class="btn-action primary" style="padding:6px 13px;font-size:11.5px;white-space:nowrap;" onclick="window.openPartnerReturnModal()">✉ Retorno cliente</button>';
      resumoPane.appendChild(retBar);
    }
    if (retBar && resumoPane) {
      var isEditing = document.getElementById("drawerEditForm")?.style.display === "flex";
      retBar.style.display = (!isEditing && t.status === "Em andamento") ? "flex" : "none";
      if (obsContainer && obsContainer.parentElement === resumoPane) {
        resumoPane.insertBefore(retBar, obsContainer);
      }
    }
  };
  openDrawer = window.openDrawer;

  // Cards da fila: remove CNPJ de Exceção VPO e remove "Sem prazo definido."
  var _origRenderColV71 = renderPartnerCardsColumn;
  renderPartnerCardsColumn = function(containerId, list, showSubPartnerTag) {
    _origRenderColV71(containerId, list, showSubPartnerTag);
    var container = document.getElementById(containerId);
    if (!container || !list || !list.length) return;
    var sorted = list.slice().sort(function(a, b) {
      var da = parseDateBR(a.startDate), db = parseDateBR(b.startDate);
      var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
      return openSortMode === "newest" ? tb - ta : ta - tb;
    });
    var cards = container.querySelectorAll(".progress-card");
    cards.forEach(function(card, idx) {
      var t = sorted[idx];
      if (!t) return;
      var noNote = card.querySelector(".card-no-official-note");
      if (noNote) noNote.remove();
      if (t.solicitacao === "Exceção VPO") {
        var strip = card.querySelector(".card-official-strip");
        if (strip) {
          var warn = (String(t.vpoStatus || "").toUpperCase() === "NEEDS_OPERATOR_ACTION");
          strip.innerHTML =
            '<span class="card-official-label">MoveMais</span>' +
            '<span style="font-size:10px;font-weight:700;color:' + (warn ? "#F97316" : "var(--status-warn)") + ';">' +
              (warn ? "⚠ Observação • Pendente operador" : "Em tratativa") +
            '</span>';
        }
      }
    });
  };

  // Notificações: começa zerado, sem abas/colunas, apenas novas ocorrências
  var V70_NOTIF_FEED_KEY = "truckpag_v70_live_occurrences";
  var baselineInitialized = false;
  var ticketStateBaseline = {};

  function getStoredOccurrencesV70() {
    try {
      var raw = localStorage.getItem(V70_NOTIF_FEED_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }
  function saveStoredOccurrencesV70(list) {
    try { localStorage.setItem(V70_NOTIF_FEED_KEY, JSON.stringify((list || []).slice(0, 40))); } catch (e) {}
  }
  function buildTicketWatchState(t) {
    if (!t) return "";
    return [String(t.status || ""), String(t.approvalStatus || "").toUpperCase(), String(t.vpoStatus || "").toUpperCase()].join("|");
  }
  function formatShortNowV70() {
    var d = new Date();
    return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + " " +
           String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function detectNewOccurrencesV70() {
    var list = window.allTickets || [];
    if (!baselineInitialized) {
      list.forEach(function(t) { if (t && t.id) ticketStateBaseline[t.id] = buildTicketWatchState(t); });
      if ((typeof hasLoadedFromSheet !== "undefined" && hasLoadedFromSheet) || list.length > 0) baselineInitialized = true;
      return;
    }
    var feed = getStoredOccurrencesV70();
    var changed = false;
    list.forEach(function(t) {
      if (!t || !t.id) return;
      var curState = buildTicketWatchState(t);
      var prevState = ticketStateBaseline[t.id];
      if (prevState !== undefined && prevState !== curState) {
        var prevParts = prevState.split("|");
        var prevStatus = prevParts[0];
        var prevAppr = prevParts[1];
        var prevVpo = prevParts[2];
        var curAppr = String(t.approvalStatus || "").toUpperCase();
        var curVpo = String(t.vpoStatus || "").toUpperCase();
        var cardName = String(t.client || t.ipProtocol || t.id).trim();
        var kind = "", msg = "";
        if (t.status === "Concluído" && prevStatus !== "Concluído" && (curAppr === "COMPLETED" || curVpo === "COMPLETED" || /automaticamente/i.test(String(t.description || "")))) {
          kind = "autodone";
          msg = "Atualização no card " + cardName + ", finalizado automaticamente.";
        } else if (t.status === "Em andamento" && ((curVpo === "NEEDS_OPERATOR_ACTION" && prevVpo !== "NEEDS_OPERATOR_ACTION") || (curAppr === "REJECTED" && prevAppr !== "REJECTED"))) {
          kind = "pending";
          msg = "Atualização no card " + cardName + ", pendente retorno operador.";
        }
        if (kind && msg) {
          var occId = t.id + "|" + kind + "|" + curState;
          if (!feed.some(function(x) { return x.occId === occId; })) {
            feed.unshift({ occId: occId, ticketId: t.id, client: t.client || "Cliente", protocol: t.ipProtocol || "", kind: kind, message: msg, at: formatShortNowV70(), seen: false });
            changed = true;
          }
        }
      }
      ticketStateBaseline[t.id] = curState;
    });
    if (changed) saveStoredOccurrencesV70(feed);
  }
  function renderCleanNotificationsUI() {
    var badgeEl = document.getElementById("v64NotifBadge");
    var pulseEl = document.getElementById("v64NotifPulse");
    var subEl   = document.getElementById("v64NotifSubSummary");
    var listEl  = document.getElementById("v64NotifList");
    var tabsEl  = document.getElementById("v64NotifTabs");
    if (tabsEl) tabsEl.style.display = "none";
    if (!badgeEl || !listEl) return;
    var feed = getStoredOccurrencesV70();
    var unseen = feed.filter(function(x) { return !x.seen; });
    if (unseen.length > 0) {
      badgeEl.style.display = "inline-flex";
      badgeEl.textContent = unseen.length > 99 ? "99+" : String(unseen.length);
      var hasPending = unseen.some(function(x) { return x.kind === "pending"; });
      badgeEl.classList.toggle("is-urgent", hasPending);
      badgeEl.classList.toggle("is-success-badge", !hasPending);
      if (pulseEl) pulseEl.style.display = "block";
    } else {
      badgeEl.style.display = "none";
      if (pulseEl) pulseEl.style.display = "none";
    }
    if (subEl) subEl.textContent = unseen.length > 0 ? (unseen.length + " nova(s) ocorrência(s)") : "Nenhuma nova ocorrência";
    if (!feed.length) {
      listEl.innerHTML = '<div class="v64-notif-empty">Nenhuma nova ocorrência no momento.</div>';
      return;
    }
    listEl.innerHTML = feed.map(function(item) {
      var cls = "v70-notif-occurrence " + (item.kind === "pending" ? "is-pending" : "is-autodone");
      var protoInfo = item.protocol ? ("Protocolo " + escapeHtml(item.protocol)) : escapeHtml(item.ticketId);
      var unreadDot = !item.seen ? '<span style="color:var(--tp-green);font-weight:800;">● Nova</span>' : '<span>Vista</span>';
      return '<div class="' + cls + '" onclick="window.v70OpenOccurrence(\'' + escapeHtml(item.occId) + '\', \'' + escapeHtml(item.ticketId) + '\')">' +
        '<div class="v70-notif-msg">' + escapeHtml(item.message) + '</div>' +
        '<div class="v70-notif-meta"><span>' + protoInfo + ' • ' + unreadDot + '</span><span>' + escapeHtml(item.at || "") + '</span></div>' +
      '</div>';
    }).join("");
  }
  window.v70OpenOccurrence = function(occId, ticketId) {
    var feed = getStoredOccurrencesV70().map(function(item) { if (item.occId === occId) item.seen = true; return item; });
    saveStoredOccurrencesV70(feed);
    var dd = document.getElementById("v64NotifDropdown");
    var btn = document.getElementById("v64NotifBtn");
    if (dd) dd.style.display = "none";
    if (btn) btn.classList.remove("is-open");
    var found = (window.allTickets || []).find(function(x) { return String(x.id).trim() === String(ticketId).trim(); });
    if (found) window.openDrawer(found, false);
    renderCleanNotificationsUI();
  };
  window.v68MarkAllAutoDoneSeen = function() {
    saveStoredOccurrencesV70([]);
    renderCleanNotificationsUI();
    showToast("Notificações limpas.");
  };
  window.v64ToggleNotifDropdown = function(ev) {
    if (ev) ev.stopPropagation();
    var dd = document.getElementById("v64NotifDropdown");
    var btn = document.getElementById("v64NotifBtn");
    if (!dd) return;
    var willOpen = (dd.style.display !== "flex");
    dd.style.display = willOpen ? "flex" : "none";
    if (btn) btn.classList.toggle("is-open", willOpen);
    if (willOpen) renderCleanNotificationsUI();
  };
  if (!localStorage.getItem("truckpag_v71_zeroed_once")) {
    saveStoredOccurrencesV70([]);
    localStorage.setItem("truckpag_v71_zeroed_once", "1");
  }
  (window.allTickets || []).forEach(function(t) { if (t && t.id) ticketStateBaseline[t.id] = buildTicketWatchState(t); });
  if ((typeof hasLoadedFromSheet !== "undefined" && hasLoadedFromSheet) || (window.allTickets || []).length > 0) baselineInitialized = true;

  var _origRenderAllV71 = window.renderAll;
  window.renderAll = function() {
    _origRenderAllV71();
    detectNewOccurrencesV70();
    renderCleanNotificationsUI();
    window.setSyncBadge("", "Sincronizado");
  };
  renderAll = window.renderAll;
  window.renderAll();
})();

(function() {
  var TV_KEY = "truckpag_v72_tv_design";
  var tvPageIdx = 0;

  window.v72ToggleTvDesign = function() {
    var active = document.body.classList.toggle("tv-design-active");
    try { localStorage.setItem(TV_KEY, active ? "1" : "0"); } catch(e) {}
    var lbl = document.getElementById("tvDesignToggleText");
    if (lbl) lbl.textContent = active ? "Design TV: Ativo" : "Design TV";
    if (typeof showToast === "function") {
      showToast(active ? "Design TV ativado para teste." : "Design padrão restaurado.");
    }
    if (typeof renderAll === "function") renderAll();
  };

  try {
    if (localStorage.getItem(TV_KEY) === "1") {
      document.body.classList.add("tv-design-active");
      var lblInit = document.getElementById("tvDesignToggleText");
      if (lblInit) lblInit.textContent = "Design TV: Ativo";
    }
  } catch(e) {}

  function ensurePaginationBar() {
    var grid = document.getElementById("openColumnsGrid");
    if (!grid) return null;
    var bar = document.getElementById("tvPaginationBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "tvPaginationBar";
      bar.className = "tv-pagination-bar";
      grid.parentNode.appendChild(bar);
    }
    return bar;
  }

  var _origRenderAllV72 = window.renderAll;
  window.renderAll = function() {
    if (typeof _origRenderAllV72 === "function") _origRenderAllV72();
    var isTv = document.body.classList.contains("tv-design-active");
    var bar = ensurePaginationBar();
    if (!bar) return;

    if (!isTv) {
      bar.classList.remove("has-pages");
      bar.innerHTML = "";
      return;
    }

    var pageSize = 9;
    var maxColCards = 0;
    document.querySelectorAll("#openColumnsGrid .column-cards-list").forEach(function(col) {
      var cards = Array.from(col.querySelectorAll(".progress-card"));
      if (cards.length > maxColCards) maxColCards = cards.length;
      cards.forEach(function(c) {
        var txt = (c.textContent || "").toLowerCase();
        if (txt.indexOf("atrasado") !== -1 || txt.indexOf("vence hoje") !== -1) {
          c.classList.add("has-alert-state");
        } else {
          c.classList.remove("has-alert-state");
        }
      });
    });

    var totalPages = Math.max(1, Math.ceil(maxColCards / pageSize));
    if (tvPageIdx >= totalPages) tvPageIdx = 0;

    document.querySelectorAll("#openColumnsGrid .column-cards-list").forEach(function(col) {
      var cards = Array.from(col.querySelectorAll(".progress-card"));
      cards.forEach(function(c, idx) {
        var start = tvPageIdx * pageSize;
        var end = start + pageSize;
        c.style.display = (idx >= start && idx < end) ? "" : "none";
      });
    });

    if (totalPages > 1) {
      bar.classList.add("has-pages");
      var pills = "";
      for (var p = 0; p < totalPages; p++) {
        pills += '<button type="button" class="tv-page-pill ' + (p === tvPageIdx ? 'is-active' : '') + '" onclick="window.v72SetTvPage(' + p + ')" aria-label="Página ' + (p + 1) + '"></button>';
      }
      bar.innerHTML = pills;
    } else {
      bar.classList.remove("has-pages");
      bar.innerHTML = "";
    }
  };

  window.v72SetTvPage = function(p) {
    tvPageIdx = p || 0;
    if (typeof renderAll === "function") renderAll();
  };

  setInterval(function() {
    if (!document.body.classList.contains("tv-design-active")) return;
    var bar = document.getElementById("tvPaginationBar");
    var totalPages = bar ? bar.querySelectorAll(".tv-page-pill").length : 0;
    if (totalPages > 1) {
      tvPageIdx = (tvPageIdx + 1) % totalPages;
      if (typeof renderAll === "function") renderAll();
    }
  }, 12000);

  if (typeof renderAll === "function") renderAll();
})();

// --- Script: v110UnifiedCore ---
(function() {
  var st = document.createElement("style");
  st.id = "v110Styles";
  st.textContent =
    "#v70ResumoClientReturnBar, .v68-vpo-alert-banner, .v64-pipeline-card, #v107HistoryFeedBox, #v104DrawerStatusChip, #v45HelperContainer, #v45ContestBox, #v45TagBox { display: none !important; }" +
    ".v110-status-banner { padding: 8px 12px; border-radius: 8px; font-size: 12px; font-weight: 800; background: var(--ref-bg-card); border: 1px solid var(--ref-border-strong); color: var(--ref-green); display:flex; align-items:center; justify-content:space-between; }" +
    ".v110-status-banner.is-warn { color: var(--ref-yellow); border-color: var(--ref-yellow-border); background: var(--ref-yellow-bg); }" +
    ".v110-status-banner.is-purple { color: #D8B4FE; border-color: rgba(168,85,247,0.45); background: rgba(168,85,247,0.14); }" +
    ".v110-status-banner.is-danger { color: var(--ref-red); border-color: var(--ref-red-border); background: var(--ref-red-bg); }" +
    ".v110-card-data-details { background: var(--ref-bg-card); border: 1px solid var(--ref-border); border-radius: 10px; overflow: hidden; }" +
    ".v110-card-data-details > summary { list-style: none; cursor: pointer; padding: 10px 14px; font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; color: var(--ref-text-secondary); display: flex; justify-content: space-between; align-items: center; user-select: none; }" +
    ".v110-card-data-details > summary::-webkit-details-marker { display: none; }" +
    ".v110-card-data-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 12px 12px; }" +
    ".v66-chat-bubble.is-clickable-mail { cursor: pointer; transition: border-color .15s, background .15s; }" +
    ".v66-chat-bubble.is-clickable-mail:hover { border-color: var(--ref-green-border); }" +
    ".v66-chat-bubble.is-collapsed .v66-chat-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }" +
    ".v66-chat-bubble:not(.is-collapsed) .v66-chat-text { white-space: pre-wrap; word-break: break-word; }" +
    ".v110-expand-hint { font-size: 10px; font-weight: 700; color: var(--ref-green); margin-left: 6px; user-select: none; }" +
    ".v110-dup-row-card { background: var(--ref-bg-card); border: 1px solid var(--ref-border); border-radius: 8px; padding: 9px 10px; display: grid; grid-template-columns: 110px 1fr 135px 115px 28px; gap: 6px; align-items: center; }" +
    "@media (max-width: 620px) { .v110-dup-row-card { grid-template-columns: 1fr 1fr; } }" +
    ".v110-foratag-row { display: grid; grid-template-columns: 135px 1fr 32px; gap: 8px; align-items: center; }";
  document.head.appendChild(st);

  var DDD_TO_UF = {
    "11":"SP","12":"SP","13":"SP","14":"SP","15":"SP","16":"SP","17":"SP","18":"SP","19":"SP",
    "21":"RJ","22":"RJ","24":"RJ","27":"ES","28":"ES",
    "31":"MG","32":"MG","33":"MG","34":"MG","35":"MG","37":"MG","38":"MG",
    "41":"PR","42":"PR","43":"PR","44":"PR","45":"PR","46":"PR",
    "47":"SC","48":"SC","49":"SC",
    "51":"RS","53":"RS","54":"RS","55":"RS",
    "61":"DF","62":"GO","64":"GO","63":"TO","65":"MT","66":"MT","67":"MS","68":"AC","69":"RO",
    "71":"BA","73":"BA","74":"BA","75":"BA","77":"BA","79":"SE",
    "81":"PE","87":"PE","82":"AL","83":"PB","84":"RN","85":"CE","88":"CE","86":"PI","89":"PI",
    "91":"PA","93":"PA","94":"PA","92":"AM","97":"AM","95":"RR","96":"AP","98":"MA","99":"MA"
  };
  function formatPhoneStateDddNumber(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.length > 11 && digits.indexOf("55") === 0) digits = digits.slice(2);
    var ddd = digits.slice(0, 2);
    var num = digits.slice(2);
    var uf = DDD_TO_UF[ddd] || "BR";
    if (!num) return uf + "/(" + ddd + ")";
    var part1 = num.length > 8 ? num.slice(0, 5) : num.slice(0, Math.max(0, num.length - 4));
    var part2 = num.length > 8 ? num.slice(5) : num.slice(Math.max(0, num.length - 4));
    return uf + "/(" + ddd + ")" + (part1 ? part1 + "-" : "") + part2;
  }
  function attachPhoneMasks() {
    [document.querySelector('#newDemandForm input[name="contact"]'), document.getElementById("editDrawerContact")].forEach(function(inp) {
      if (!inp || inp.dataset.v110Mask) return;
      inp.dataset.v110Mask = "1";
      inp.placeholder = "UF/(DDD)99999-9999";
      inp.addEventListener("input", function() {
        var f = formatPhoneStateDddNumber(inp.value);
        if (f && inp.value !== f) inp.value = f;
      });
    });
  }

  var drawerDraftState = {
    ticketId: "",
    mode: "note",
    templateKey: "",
    text: "",
    dataExpanded: false,
    expandedEmails: {}
  };

  function isUserInteractingWithChat() {
    var active = document.activeElement;
    if (active && (active.id === "v66QuickChatInput" || active.id === "v110TemplateSelect")) return true;
    var ta = document.getElementById("v66QuickChatInput");
    if (ta && ta.value && ta.value.trim().length > 0) return true;
    return false;
  }

  function displayPartnerLabel(raw) {
    var p = String(raw || "").trim();
    if (/^connectcar$/i.test(p)) return "Conect";
    return p || "Parceiro";
  }

  window.v61GetOperatorStyle = function(rawName) {
    var key = String(rawName || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (/\b(fabio|talisson|gerente|gestor|diretor|aprovador)\b/.test(key)) {
      return { color: "#A855F7", bg: "rgba(168, 85, 247, 0.16)", border: "rgba(168, 85, 247, 0.42)" };
    }
    if (/\b(movemais|move\s*mais|connectcar|conectcar|conect)\b/.test(key)) {
      return { color: "#F97316", bg: "rgba(249, 115, 22, 0.16)", border: "rgba(249, 115, 22, 0.42)" };
    }
    if (/\b(financeiro|t\.i|ti|cadastro|control)\b/.test(key)) {
      return { color: "#3B82F6", bg: "rgba(59, 130, 246, 0.16)", border: "rgba(59, 130, 246, 0.42)" };
    }
    if (/\b(cliente)\b/.test(key)) {
      return { color: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)", border: "rgba(56, 189, 248, 0.38)" };
    }
    return { color: "#10B981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.38)" };
  };

  // Status unificado: respeita vpoStatus === "WAITING_PARTNER" e approvalStatus explícito
  // sem ficar preso em mensagens antigas dentro de t.description!
  function getUnifiedCardStatus(t) {
    if (!t) return { label: "Em andamento", tone: "normal" };
    if (String(t.status || "").toLowerCase() === "concluído") return { label: "Concluído", tone: "normal" };
    var appr = String(t.approvalStatus || "").toUpperCase();
    var vpoSt = String(t.vpoStatus || "").toUpperCase();
    var firstBlock = String(t.description || "").split(/\n(?=\[\d{2}\/\d{2})/)[0] || "";

    if (t.solicitacao === "Isenção") {
      if (appr === "COMPLETED" || t.exemptConfirmed === true || String(t.exemptConfirmed) === "true") {
        return { label: "Concluído", tone: "normal" };
      }
      if (appr === "REJECTED" || appr === "FINANCE_PENDING_OPERATOR") {
        return { label: "Pendente ação do operador", tone: "danger" };
      }
      if (appr === "APPROVED" || appr === "WAITING_FINANCE_REPLY") {
        return { label: "Aprovado / Aguardando financeiro", tone: "purple" };
      }
      if (appr === "WAITING_APPROVAL" || String(t.financeSentAt || "").trim()) {
        return { label: "Aguardando aprovação", tone: "warn" };
      }
      return { label: "Aguardando emissão do título", tone: "warn" };
    }

    var pLabel = displayPartnerLabel(typeof getTicketThird === "function" ? getTicketThird(t) : (t.terceiro || "MoveMais"));

    if (vpoSt === "WAITING_PARTNER") {
      if (t.solicitacao === "Exceção VPO") return { label: "Em tratativa • MoveMais", tone: "warn" };
      if (t.solicitacao === "Contestação") return { label: "Em análise • " + pLabel, tone: "warn" };
      if (t.solicitacao === "Cobrança fora da TAG") return { label: "Em tratativa • " + pLabel, tone: "warn" };
      return { label: "Em tratativa • " + pLabel, tone: "warn" };
    }

    if (vpoSt === "CLIENT_PENDING_REPLY" || String(t.waitingClient || "").toLowerCase() === "true") {
      return { label: "Pendente ação do operador", tone: "danger" };
    }
    if (vpoSt === "NEEDS_OPERATOR_ACTION" || (!vpoSt && /observa[cç][aã]o\/pend[eê]ncia|\[improcedente\]|\[observa[cç][aã]o\]/i.test(firstBlock))) {
      return { label: "Pendente ação do operador", tone: "danger" };
    }

    if (t.solicitacao === "Exceção VPO") return { label: "Em tratativa • MoveMais", tone: "warn" };
    if (t.solicitacao === "Contestação") return { label: "Em análise • " + pLabel, tone: "warn" };
    if (t.solicitacao === "Cobrança fora da TAG") return { label: "Em tratativa • " + pLabel, tone: "warn" };
    return { label: "Em tratativa • " + pLabel, tone: "warn" };
  }

  function nowStampWithSeconds(optDate) {
    var d = optDate || new Date();
    return String(d.getDate()).padStart(2, "0") + "/" +
           String(d.getMonth() + 1).padStart(2, "0") + "/" +
           d.getFullYear() + " " +
           String(d.getHours()).padStart(2, "0") + ":" +
           String(d.getMinutes()).padStart(2, "0") + ":" +
           String(d.getSeconds()).padStart(2, "0");
  }

  function parseStampWithSecondsToMs(str, fallbackYear) {
    if (!str) return 0;
    var s = String(str).trim();
    if (s.indexOf("T") !== -1) {
      var dIso = new Date(s);
      if (!isNaN(dIso.getTime())) return dIso.getTime();
    }
    var mFull = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (mFull) {
      return new Date(
        parseInt(mFull[3], 10), parseInt(mFull[2], 10) - 1, parseInt(mFull[1], 10),
        parseInt(mFull[4] || "0", 10), parseInt(mFull[5] || "0", 10), parseInt(mFull[6] || "0", 10)
      ).getTime();
    }
    var mShort = s.match(/(\d{2})\/(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?/);
    if (mShort) {
      var yr = fallbackYear || new Date().getFullYear();
      return new Date(
        yr, parseInt(mShort[2], 10) - 1, parseInt(mShort[1], 10),
        parseInt(mShort[3], 10), parseInt(mShort[4], 10), parseInt(mShort[5] || "0", 10)
      ).getTime();
    }
    return 0;
  }

  function formatDisplayNoSeconds(str) {
    var s = String(str || "").trim();
    if (!s) return "";
    if (s.indexOf("T") !== -1) {
      var dt = new Date(s);
      if (!isNaN(dt.getTime())) {
        return String(dt.getDate()).padStart(2, "0") + "/" + String(dt.getMonth() + 1).padStart(2, "0") + " " +
               String(dt.getHours()).padStart(2, "0") + ":" + String(dt.getMinutes()).padStart(2, "0");
      }
    }
    return s.replace(/^(\d{2}\/\d{2})(?:\/\d{4})?\s+(\d{2}:\d{2})(?::\d{2})?$/, "$1 $2");
  }

  function cleanHistoryTextNoise(raw, ticket) {
    var txt = String(raw || "").trim();
    if (!txt) return "";
    if (ticket && ticket.solicitacao === "Isenção" && /^tarifa\s+(segunda\s+via|mensalidade|ades[aã]o)\b/i.test(txt)) return "";
    // Remove artefatos de telefone embutidos pelo Gmail como <(236)%20863-7063>
    txt = txt.replace(/\s*<(?:\(\d+\)|tel:|mailto:)[^>]*>/gi, "");
    txt = txt.replace(/\s*\(Protocolo\s+[^)]+\)/gi, "");
    txt = txt.replace(/\s*[—\-•]\s*Status:\s*[^.\n]+\.?/gi, ".");
    txt = txt.replace(/^Protocolo\s+[A-Z0-9-]+\s+enviado/gi, "Confirmação de protocolo enviada");
    return txt.trim();
  }

  function getTemplatesForTicket(t) {
    var sol = String((t && t.solicitacao) || "").trim();
    if (sol === "Isenção") {
      return [
        { k: "isencao_tratativa", label: "Em tratativa / programada", text: "Informamos que sua solicitação segue em tratativa junto ao setor responsável e está programada para processamento. Assim que tivermos atualização, retornaremos por este mesmo e-mail." }
      ];
    }
    if (sol === "Exceção VPO") {
      return [
        { k: "vpo_tratativa", label: "Em tratativa no setor responsável", text: "Informamos que sua solicitação segue em tratativa junto ao setor responsável. Assim que tivermos atualização, retornaremos por este mesmo e-mail." }
      ];
    }
    if (sol === "Cobrança fora da TAG") {
      return [
        { k: "ft_tratativa", label: "Em análise de atribuição à TAG", text: "Informamos que sua solicitação de atribuição de passagens à TAG segue em análise junto à operadora. Orientamos aguardar nosso parecer antes de realizar pagamento avulso na concessionária." }
      ];
    }
    return [
      { k: "geral_tratativa", label: "Em tratativa junto ao parceiro", text: "Informamos que sua solicitação segue em tratativa junto ao setor responsável. Assim que tivermos atualização, retornaremos por este mesmo e-mail." },
      { k: "geral_dados", label: "Solicitar dados / confirmação", text: "Recebemos um posicionamento referente à sua solicitação e precisamos confirmar algumas informações complementares. Por gentileza, responda a este e-mail com os dados solicitados." },
      { k: "contest_extrato", label: "Contestação realizada (acompanhar extrato)", text: "Informamos que a contestação das passagens foi realizada com sucesso. Orientamos que acompanhe o retorno da concessionária por meio do seu extrato na plataforma TruckPag." }
    ];
  }

  function buildStandardCollapsibleCardDataHtml(t) {
    var tariffMap = { "ADESAO": "Tarifa adesão", "SEGUNDA_VIA": "Tarifa segunda via", "MENSALIDADE": "Tarifa mensalidade" };
    var contestSubMap = { "DIVERGENCIA_EIXOS": "Cobrança de eixo indevido", "DUPLICIDADE": "Cobrança em duplicidade", "AUTUACAO": "Autuação" };
    var tipoVal = t.solicitacao === "Isenção"
      ? (tariffMap[String(t.exemptionType || "").toUpperCase()] || t.exemptionType || "-")
      : (t.solicitacao === "Contestação" ? (contestSubMap[String(t.contestSubtype || "").toUpperCase()] || t.contestSubtype || "Cobrança de eixo indevido") : (t.manutencaoTipo || "-"));
    var vencVal = t.titleDueDate || t.titleEmissionDate || (t.returnDate && t.returnDate !== "A definir" ? t.returnDate : "-");
    var officialDays = typeof getFixedPartnerSla === "function" ? getFixedPartnerSla(t.product, t.solicitacao) : 0;
    var officialDue = typeof getOfficialDeadline === "function" ? getOfficialDeadline(t) : "";

    var fields = [
      ["OPERADOR", t.operator || "-"],
      ["ID CLIENTE", t.clientId || "-"],
      ["PRODUTO", typeof normalizeProduct === "function" ? normalizeProduct(t.product) : (t.product || "-")],
      ["PARCEIRO", displayPartnerLabel(typeof getTicketThird === "function" ? getTicketThird(t) : (t.terceiro || "-"))],
      ["SOLICITAÇÃO", typeof getDisplaySolicitation === "function" ? getDisplaySolicitation(t) : (t.solicitacao || "-")],
      ["TIPO", tipoVal],
      ["VALOR TOTAL", t.value || "-"],
      ["VENCIMENTO", vencVal],
      ["TÍTULO", t.invoiceTitle || "-"],
      ["PROTOCOLO", t.ipProtocol || "-"]
    ];
    if (officialDays) {
      fields.push(["PRAZO OFICIAL (INTERNO)", officialDays + " dias" + (officialDue ? (" • Ref.: " + officialDue) : "")]);
    }
    if (t.vpoCnpj) fields.push(["CNPJ ANTT", t.vpoCnpj]);
    if (t.vpoPlates) fields.push(["PLACAS", t.vpoPlates]);
    if (t.foraTagJson) {
      try {
        var ftArr = JSON.parse(t.foraTagJson);
        if (Array.isArray(ftArr) && ftArr.length) {
          fields.push(["PLATAFORMAS / LINKS", ftArr.map(function(x) { return (x.plate || "-") + ": " + (x.link || "-"); }).join(" | ")]);
        }
      } catch (eFt) {}
    }

    var cellsHtml = fields.map(function(pair) {
      return '<div class="detail-cell"><div class="detail-cell-label">' + escapeHtml(pair[0]) + '</div><div class="detail-cell-val">' + escapeHtml(String(pair[1] || "-")) + '</div></div>';
    }).join("");

    var openAttr = drawerDraftState.dataExpanded ? " open" : "";
    return (
      '<details class="v110-card-data-details" id="v110CardDataDetails"' + openAttr + ' ontoggle="window.v110OnToggleCardData(this.open)">' +
        '<summary><span>Dados do card</span><span style="font-size:11px;color:var(--ref-green);" id="v110CardDataToggleHint">' + (drawerDraftState.dataExpanded ? "Recolher" : "Expandir") + '</span></summary>' +
        '<div class="v110-card-data-grid">' + cellsHtml + '</div>' +
      '</details>'
    );
  }

  window.v110OnToggleCardData = function(isOpen) {
    drawerDraftState.dataExpanded = !!isOpen;
    var hint = document.getElementById("v110CardDataToggleHint");
    if (hint) hint.textContent = isOpen ? "Recolher" : "Expandir";
  };

  function hashKeySimple(str) {
    var h = 0, s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    }
    return "m" + Math.abs(h);
  }

  function buildCleanHistoryAndComposerHtml(t) {
    var entries = [];
    var seq = 0;
    var startDt = typeof parseDateBR === "function" ? parseDateBR(t.startDate) : null;
    var baseYear = startDt ? startDt.getFullYear() : new Date().getFullYear();
    var baseMs = startDt ? startDt.getTime() : 0;
    var seenExact = {};
    var seenOpeningKinds = {};

    function normalizeAuthorForDisplay(authorRaw, bodyText) {
      var firstPart = String(authorRaw || "").split("•")[0].trim();
      var cleaned = typeof window.v61CleanOperatorName === "function"
        ? window.v61CleanOperatorName(firstPart)
        : (firstPart || "Operador");
      // Corrige registros antigos em que o envio inicial ao Financeiro foi gravado como "Financeiro" em vez do operador
      if (/^financeiro$/i.test(cleaned) && /^e-mail de solicita[cç][aã]o de isen[cç][aã]o enviado para gest[aã]o e financeiro/i.test(bodyText)) {
        return typeof window.v61CleanOperatorName === "function" ? window.v61CleanOperatorName(t.operator || "Operador") : (t.operator || "Operador");
      }
      if (/^connectcar$/i.test(cleaned)) return "Conect";
      return cleaned;
    }

    function pushEntry(isMail, stampRaw, tsMs, authorRaw, bodyRaw) {
      var cleanBody = cleanHistoryTextNoise(bodyRaw, t);
      if (!cleanBody) return;
      var authorClean = normalizeAuthorForDisplay(authorRaw, cleanBody);

      // Deduplicação de logs de abertura (evita duplicar entre emailHistoryLogs legado e description)
      var isOpeningProto = /^confirma[cç][aã]o de (protocolo|abertura)/i.test(cleanBody);
      var isOpeningPartner = /^(exce[cç][aã]o de vpo encaminhada|e-mail de solicita[cç][aã]o de isen[cç][aã]o enviado|solicita[cç][aã]o de (contesta[cç][aã]o|atribui[cç][aã]o) enviada)/i.test(cleanBody);
      if (isOpeningProto) {
        if (seenOpeningKinds.proto) return;
        seenOpeningKinds.proto = true;
      }
      if (isOpeningPartner) {
        if (seenOpeningKinds.partner) return;
        seenOpeningKinds.partner = true;
      }

      var normSnippet = cleanBody.toLowerCase().replace(/\s+/g, " ").slice(0, 120);
      var dedupKey = authorClean.toLowerCase() + "|" + normSnippet + "|" + (tsMs ? Math.floor(tsMs / 60000) : 0);
      if (seenExact[dedupKey]) return;
      seenExact[dedupKey] = true;

      var isSuccess = /card conclu[ií]do|isen[cç][aã]o aplicada no t[ií]tulo|realizada com sucesso|parecer formatado truckpag enviado/i.test(cleanBody);
      var isWarn = /aguardando a[cç][aã]o do operador|observa[cç][aã]o\/pend[eê]ncia|n[aã]o aprovado|\[improcedente\]|\[observa[cç][aã]o\]/i.test(cleanBody);
      var singleLine = cleanBody.replace(/\s+/g, " ").trim();
      var summary = singleLine.length > 96 ? (singleLine.slice(0, 96) + "...") : singleLine;
      var hasMore = cleanBody.indexOf("\n") !== -1 || cleanBody.length > 96;
      var stableId = hashKeySimple((tsMs || seq) + "_" + authorClean + "_" + cleanBody.slice(0, 40));

      entries.push({
        idKey: stableId,
        isEmail: !!isMail,
        kindTag: isMail ? "e-mail" : "nota",
        author: authorClean,
        timeDisp: formatDisplayNoSeconds(stampRaw),
        fullBody: cleanBody,
        summaryBody: summary,
        hasMoreContent: hasMore,
        isSuccess: isSuccess,
        isWarn: isWarn,
        tsMs: tsMs || 0,
        seq: seq++
      });
    }

    // Divide APENAS no início de cada carimbo [dd/MM/yyyy HH:mm(:ss) - Autor]:
    // preservando parágrafos e listas de placas com linhas em branco dentro do mesmo e-mail!
    var rawDesc = String(t.description || "").trim();
    if (rawDesc) {
      var blocks = rawDesc.split(/(?=\[\d{2}\/\d{2}(?:\/\d{4})?\s+\d{2}:\d{2}(?::\d{2})?\s*-\s*[^\]]+\]:?)/g)
        .map(function(s) { return s.trim(); }).filter(Boolean);

      blocks.forEach(function(blk) {
        var m = blk.match(/^\[(\d{2}\/\d{2}(?:\/\d{4})?\s+\d{2}:\d{2}(?::\d{2})?)\s*-\s*([^\]]+)\]:?\s*([\s\S]*)$/);
        if (m) {
          var stampStr = m[1];
          var whoStr = m[2];
          var bodyStr = (m[3] || "").trim();
          var isMailEntry = /e-mail|email|retorno|aprova[cç][aã]o|envio|acionamento|movemais|connectcar|conect|financeiro/i.test(whoStr) && !/•\s*nota\b/i.test(whoStr);
          var ms = parseStampWithSecondsToMs(stampStr, baseYear);
          pushEntry(isMailEntry, stampStr, ms, whoStr, bodyStr);
        } else {
          pushEntry(false, t.startDate || "", baseMs, t.operator, blk);
        }
      });
    }

    if (Array.isArray(t.emailHistoryLogs)) {
      t.emailHistoryLogs.forEach(function(lg) {
        if (!lg || !lg.text) return;
        var ms = parseStampWithSecondsToMs(lg.atIso || lg.at, baseYear);
        pushEntry(true, lg.at || lg.atIso || "", ms, lg.operator || t.operator, lg.text);
      });
    }

    // Ordenação estritamente cronológica (mais recente no topo, desempate pela ordem de inserção)
    entries.sort(function(a, b) {
      if (b.tsMs !== a.tsMs) return b.tsMs - a.tsMs;
      return a.seq - b.seq;
    });

    var mode = (drawerDraftState.ticketId === t.id && drawerDraftState.mode) ? drawerDraftState.mode : "note";
    var templates = getTemplatesForTicket(t);
    var showTpl = (mode === "client_email");
    var partnerName = displayPartnerLabel(typeof getTicketThird === "function" ? getTicketThird(t) : (t.terceiro || "Parceiro"));
    var canPartnerMail = String(partnerName).toUpperCase() !== "T.I";

    var tplOptionsHtml = '<option value="">Template rápido...</option>' +
      templates.map(function(tp) {
        var sel = (drawerDraftState.templateKey === tp.k) ? " selected" : "";
        return '<option value="' + tp.k + '"' + sel + '>' + escapeHtml(tp.label) + '</option>';
      }).join("");

    var feedHtml = entries.length === 0
      ? '<div style="font-size:11.5px;color:var(--text-muted);padding:8px 2px;">Nenhum registro no histórico ainda.</div>'
      : entries.map(function(en) {
          var st = window.v61GetOperatorStyle(en.author);
          var initial = String(en.author || "•").charAt(0).toUpperCase();
          var isExpanded = !!drawerDraftState.expandedEmails[en.idKey];
          var bubbleCls = "v66-chat-bubble" +
            (en.isSuccess ? " is-success" : (en.isWarn ? " is-partner-warn" : (en.isEmail ? " is-mail" : ""))) +
            (en.isEmail ? (" is-clickable-mail" + (isExpanded ? "" : " is-collapsed")) : "");
          var clickAttr = needsExpandControl ? (' onclick="window.v110ToggleEmailExpand(\'' + en.idKey + '\')" title="Clique para expandir ou recolher o e-mail completo"') : "";
          var shownText = (!en.isEmail || isExpanded) ? en.fullBody : en.summaryBody;
          var needsExpandControl = en.isEmail && (en.fullBody.indexOf("\n") !== -1 || en.fullBody.length > 78);
          var expandBadge = needsExpandControl
            ? ('<span class="v110-expand-hint">' + (isExpanded ? "▴ Recolher" : "▾ Ver") + '</span>')
            : "";

          return (
            '<div class="v66-chat-row">' +
              '<div class="v66-chat-avatar" style="color:' + st.color + ';background:' + st.bg + ';border:1px solid ' + st.border + ';">' + escapeHtml(initial) + '</div>' +
              '<div class="' + bubbleCls + '"' + clickAttr + ' data-entry-id="' + en.idKey + '">' +
                '<div class="v66-chat-top">' +
                  '<span class="v66-chat-author">' +
                    '<span class="v66-chat-dot" style="background:' + st.color + ';"></span>' +
                    escapeHtml(en.author) +
                    '<span class="v66-chat-kind">' + escapeHtml(en.kindTag) + '</span>' +
                    expandBadge +
                  '</span>' +
                  '<span class="v66-chat-time">' + escapeHtml(en.timeDisp) + '</span>' +
                '</div>' +
                '<div class="v66-chat-text" data-full-text="' + escapeHtml(en.fullBody) + '" data-summary-text="' + escapeHtml(en.summaryBody) + '">' + escapeHtml(shownText) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join("");

    var placeholderTxt = mode === "note"
      ? "Escrever nota interna para a equipe..."
      : (mode === "client_email" ? "Escrever resposta simples/humanizada para o cliente..." : ("Escrever resposta simples/humanizada para " + partnerName + "..."));

    return (
      '<div class="v66-chat-card" id="v61UnifiedObsBox">' +
        '<div class="v66-chat-head">' +
          '<div class="detail-cell-label">Histórico do card</div>' +
          '<span class="v66-chat-count">' + entries.length + ' registro(s)</span>' +
        '</div>' +
        '<div class="v66-chat-quickbar" style="flex-direction:column;align-items:stretch;gap:8px;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<label class="checkbox-pill-v43" style="padding:4px 9px;font-size:11px;">' +
                '<input type="radio" name="v110ChatMode" value="note"' + (mode === "note" ? " checked" : "") + ' onchange="window.v110SetChatMode(\'note\')" />' +
                '<span>Nota interna</span>' +
              '</label>' +
              '<label class="checkbox-pill-v43" style="padding:4px 9px;font-size:11px;">' +
                '<input type="radio" name="v110ChatMode" value="client_email"' + (mode === "client_email" ? " checked" : "") + ' onchange="window.v110SetChatMode(\'client_email\')" />' +
                '<span>Responder cliente via e-mail</span>' +
              '</label>' +
              (canPartnerMail
                ? ('<label class="checkbox-pill-v43" style="padding:4px 9px;font-size:11px;">' +
                     '<input type="radio" name="v110ChatMode" value="partner_email"' + (mode === "partner_email" ? " checked" : "") + ' onchange="window.v110SetChatMode(\'partner_email\')" />' +
                     '<span>Responder parceiro via e-mail</span>' +
                   '</label>')
                : '') +
            '</div>' +
            '<select class="edit-select" id="v110TemplateSelect" style="display:' + (showTpl ? "inline-block" : "none") + ';width:auto;min-width:220px;padding:4px 8px;font-size:11px;" onchange="window.v110ApplyChatTemplate(this.value)">' +
              tplOptionsHtml +
            '</select>' +
          '</div>' +
          '<div style="display:flex;gap:6px;align-items:flex-end;">' +
            '<textarea class="edit-textarea" id="v66QuickChatInput" rows="2" placeholder="' + escapeHtml(placeholderTxt) + '" style="flex:1;" oninput="window.v110SaveDraftText(this.value)"></textarea>' +
            '<button type="button" class="btn-action primary" style="padding:8px 14px;white-space:nowrap;" onclick="window.v110SubmitChat()">' + (mode === "note" ? "Registrar" : "Enviar e-mail") + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="v66-chat-feed">' + feedHtml + '</div>' +
      '</div>'
    );
  }

  window.v110SaveDraftText = function(val) {
    drawerDraftState.text = val || "";
  };

  window.v110SetChatMode = function(newMode) {
    var ta = document.getElementById("v66QuickChatInput");
    if (ta) drawerDraftState.text = ta.value;
    drawerDraftState.mode = newMode || "note";
    if (drawerDraftState.mode !== "client_email") drawerDraftState.templateKey = "";
    if (window.activeSelectedTicket) renderOrderedDrawerLayout(window.activeSelectedTicket, true);
  };

  window.v110ApplyChatTemplate = function(tplKey) {
    drawerDraftState.templateKey = tplKey || "";
    if (!tplKey || !window.activeSelectedTicket) return;
    var list = getTemplatesForTicket(window.activeSelectedTicket);
    var found = list.find(function(x) { return x.k === tplKey; });
    if (found) {
      drawerDraftState.text = found.text;
      var ta = document.getElementById("v66QuickChatInput");
      if (ta) { ta.value = found.text; ta.focus(); }
    }
  };

  window.v110ToggleEmailExpand = function(entryId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    var nextState = !drawerDraftState.expandedEmails[entryId];
    drawerDraftState.expandedEmails[entryId] = nextState;
    var ta = document.getElementById("v66QuickChatInput");
    if (ta) drawerDraftState.text = ta.value;

    var bubble = document.querySelector('.v66-chat-bubble[data-entry-id="' + entryId + '"]');
    if (bubble) {
      bubble.classList.toggle("is-collapsed", !nextState);
      var hint = bubble.querySelector(".v110-expand-hint");
      if (hint) hint.textContent = nextState ? "▴ Recolher" : "▾ Ver";
      var txtEl = bubble.querySelector(".v66-chat-text");
      if (txtEl && txtEl.dataset.fullText) {
        txtEl.textContent = nextState ? txtEl.dataset.fullText : (txtEl.dataset.summaryText || txtEl.dataset.fullText);
      }
    }
    if (window.activeSelectedTicket) renderOrderedDrawerLayout(window.activeSelectedTicket, true);
  };

  window.v110SubmitChat = function() {
    var t = window.activeSelectedTicket;
    var ta = document.getElementById("v66QuickChatInput");
    if (!t || !ta) return;
    var msg = (ta.value || "").trim();
    if (!msg) return;

    var mode = drawerDraftState.mode || "note";
    var op = typeof window.v61CleanOperatorName === "function" ? window.v61CleanOperatorName(getActiveOperator()) : getActiveOperator();
    var now = new Date();
    var stampSec = nowStampWithSeconds(now);

    if (mode === "client_email" && !String(t.clientEmail || "").trim()) {
      showToast("Cadastre o e-mail do cliente antes de enviar.", true);
      return;
    }

    var tagRole = mode === "note" ? "Nota" : "E-mail";
    var newLine = "[" + stampSec + " - " + op + " • " + tagRole + "]: " + msg;
    t.description = t.description ? (newLine + "\n\n" + t.description) : newLine;
    t.updatedAt = now.toISOString();

    var payload = {
      apiKey: typeof API_KEY !== "undefined" ? API_KEY : "",
      action: "update",
      id: t.id,
      actingOperator: op,
      operatorName: op,
      skipBackendDescLog: true
    };

    if (mode === "client_email") {
      t.emailSentAt = now.toISOString();
      t.emailSentBy = op;
      t.waitingClient = "false";
      if (String(t.vpoStatus || "").toUpperCase() === "CLIENT_PENDING_REPLY") {
        t.vpoStatus = "WAITING_PARTNER";
      }
      payload.sendPartnerReturn = true;
      payload.partnerReturnMsg = msg;
    } else if (mode === "partner_email") {
      // Ao responder ao parceiro via e-mail:
      // 1) Assina como operador ativo (op)
      // 2) Devolve automaticamente o status/responsabilidade para o parceiro!
      t.partnerNotifiedAt = now.toISOString();
      t.emailSentBy = op;
      if (t.solicitacao === "Isenção") {
        var curAppr = String(t.approvalStatus || "").toUpperCase();
        if (curAppr === "REJECTED") t.approvalStatus = "WAITING_APPROVAL";
        else if (curAppr === "FINANCE_PENDING_OPERATOR") t.approvalStatus = "APPROVED";
        t.vpoStatus = "";
      } else {
        t.vpoStatus = "WAITING_PARTNER";
      }
      payload.sendToPartnerFromChat = true;
      payload.partnerChatMsg = msg;
    }

    payload.ticket = t;

    drawerDraftState.text = "";
    drawerDraftState.templateKey = "";
    drawerDraftState.mode = "note";

    window.allTickets = (window.allTickets || []).map(function(x) { return x.id === t.id ? t : x; });
    if (typeof saveStoredTickets === "function") saveStoredTickets();
    if (typeof registerPendingOp === "function") registerPendingOp("update", t);

    try {
      var exMetaKey = "truckpag_exemption_meta_v62";
      var rawMeta = localStorage.getItem(exMetaKey);
      var metaMap = rawMeta ? JSON.parse(rawMeta) : {};
      metaMap[t.id] = Object.assign({}, metaMap[t.id] || {}, {
        vpoStatus: t.vpoStatus || "",
        approvalStatus: t.approvalStatus || "",
        emailSentBy: op
      });
      localStorage.setItem(exMetaKey, JSON.stringify(metaMap));
    } catch (eMeta) {}

    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function() {
      if (typeof confirmPendingOp === "function") confirmPendingOp(t.id);
      showToast(mode === "note" ? "Nota interna registrada." : "E-mail enviado com assinatura de " + op + "!");
    }).catch(function() {
      showToast("Salvo localmente; sincronização pendente.", true);
    });

    if (typeof window.renderAll === "function") window.renderAll();
    renderOrderedDrawerLayout(t, false);
  };

  function renderOrderedDrawerLayout(t, preserveDraft) {
    if (!t) return;
    if (drawerDraftState.ticketId !== t.id) {
      drawerDraftState = { ticketId: t.id, mode: "note", templateKey: "", text: "", dataExpanded: false, expandedEmails: {} };
    } else if (!preserveDraft) {
      drawerDraftState.mode = "note";
      drawerDraftState.text = "";
      drawerDraftState.templateKey = "";
    }

    var phoneEl = document.getElementById("drawerPhoneDisplay");
    if (phoneEl && t.contact) phoneEl.innerText = formatPhoneStateDddNumber(t.contact);

    var metaBadges = document.querySelector("#drawerOverlay .drawer-meta-badges, #drawerOverlay .drawer-meta-pills-v52");
    if (metaBadges) metaBadges.style.display = "none";
    var tabsNav = document.querySelector("#drawerOverlay .drawer-tabs-nav-v44");
    if (tabsNav) tabsNav.style.display = "none";

    var resumoPane = document.getElementById("drawerTabPaneResumo");
    if (!resumoPane) return;

    var editForm = document.getElementById("drawerEditForm");
    var isEditing = !!(editForm && editForm.style.display === "flex");
    resumoPane.style.display = isEditing ? "none" : "flex";
    if (isEditing) return;

    var detailGrid = document.getElementById("drawerDetailGrid");
    if (detailGrid) detailGrid.style.display = "none";
    var exPanel = document.getElementById("v55DrawerExemptionPanel");
    if (exPanel) {
      var hasPendingTitleInput = (t.solicitacao === "Isenção" && t.status === "Em andamento" && !t.invoiceTitle && String(t.titleIssued || "").toUpperCase() === "NAO");
      if (hasPendingTitleInput) {
        exPanel.querySelectorAll(".exemption-summary-grid-v55, .v71-ex-summary-toggle-row, .v64-pipeline-card").forEach(function(n) { n.remove(); });
        exPanel.style.display = "flex";
      } else {
        exPanel.style.display = "none";
      }
    }

    var contactGrid = resumoPane.querySelector(".contact-dual-grid-v44");

    var stObj = getUnifiedCardStatus(t);
    var statusBanner = document.getElementById("v110StatusBanner");
    if (!statusBanner) {
      statusBanner = document.createElement("div");
      statusBanner.id = "v110StatusBanner";
      resumoPane.insertBefore(statusBanner, resumoPane.firstChild);
    }
    statusBanner.className = "v110-status-banner" +
      (stObj.tone === "warn" ? " is-warn" : (stObj.tone === "purple" ? " is-purple" : (stObj.tone === "danger" ? " is-danger" : "")));
    statusBanner.innerHTML = '<span>Status atual</span><strong>' + escapeHtml(stObj.label) + '</strong>';

    if (contactGrid) {
      resumoPane.insertBefore(statusBanner, contactGrid);
    }

    var dataWrap = document.getElementById("v110CardDataWrap");
    if (!dataWrap) {
      dataWrap = document.createElement("div");
      dataWrap.id = "v110CardDataWrap";
      resumoPane.appendChild(dataWrap);
    }
    dataWrap.innerHTML = buildStandardCollapsibleCardDataHtml(t);
    if (contactGrid && contactGrid.nextSibling) {
      resumoPane.insertBefore(dataWrap, contactGrid.nextSibling);
    }

    var obsContainer = document.getElementById("v61ResumoObsContainer");
    if (!obsContainer) {
      obsContainer = document.createElement("div");
      obsContainer.id = "v61ResumoObsContainer";
      resumoPane.appendChild(obsContainer);
    }
    obsContainer.innerHTML = buildCleanHistoryAndComposerHtml(t);
    resumoPane.appendChild(obsContainer);

    var ta = document.getElementById("v66QuickChatInput");
    if (ta && drawerDraftState.text) ta.value = drawerDraftState.text;
  }

  var origOpenDrawer = window.openDrawer;
  window.openDrawer = function(ticket, keepViewMode) {
    if (keepViewMode && window.activeSelectedTicket && ticket && ticket.id === window.activeSelectedTicket.id && isUserInteractingWithChat()) {
      window.activeSelectedTicket = ticket;
      return;
    }
    var res = origOpenDrawer.apply(this, arguments);
    var cur = window.activeSelectedTicket || ticket;
    if (cur) renderOrderedDrawerLayout(cur, !!keepViewMode);
    return res;
  };

  var origRenderCol = window.renderPartnerCardsColumn;
  if (typeof origRenderCol === "function") {
    window.renderPartnerCardsColumn = function(containerId, list, showSubPartnerTag) {
      origRenderCol.apply(this, arguments);
      var container = document.getElementById(containerId);
      if (!container || !Array.isArray(list)) return;
      var sorted = list.slice().sort(function(a, b) {
        var da = typeof parseDateBR === "function" ? parseDateBR(a.startDate) : null;
        var db = typeof parseDateBR === "function" ? parseDateBR(b.startDate) : null;
        var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
        return (typeof openSortMode !== "undefined" && openSortMode === "newest") ? (tb - ta) : (ta - tb);
      });
      container.querySelectorAll(".progress-card").forEach(function(card, idx) {
        var t = sorted[idx];
        if (!t) return;
        var stInfo = getUnifiedCardStatus(t);
        var strip = card.querySelector(".card-official-strip, .card-no-official-note");
        if (!strip) {
          var grid = card.querySelector(".card-metrics-grid");
          if (grid) {
            strip = document.createElement("div");
            strip.className = "card-official-strip";
            grid.appendChild(strip);
          }
        }
        if (strip) {
          var col = stInfo.tone === "danger" ? "var(--ref-red)" : (stInfo.tone === "purple" ? "#C084FC" : (stInfo.tone === "warn" ? "var(--ref-yellow)" : "var(--ref-green)"));
          strip.innerHTML =
            '<span class="card-official-label">Status atual</span>' +
            '<span style="font-size:11px;font-weight:800;color:' + col + ';">' + escapeHtml(stInfo.label) + '</span>';
        }
      });
    };
  }

  // =========================================================================
  // CONTESTAÇÃO (EIXO INDEVIDO + COBRANÇA EM DUPLICIDADE COM FOTO/ARQUIVO + AUTUAÇÃO)
  // & COBRANÇA FORA DA TAG (PLACA + LINK DINÂMICO "+" + ALERTA DE DUPLICIDADE)
  // =========================================================================
  var contestFiles = [];
  var contestRows = [];
  var foraTagItems = [{ plate: "", link: "" }];

  function normalizePlateCode(raw) {
    return String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  }

  function extractConcessionaireKeyFromUrl(rawLink) {
    var s = String(rawLink || "").trim().toLowerCase();
    if (!s) return "";
    try {
      var withProto = /^https?:\/\//.test(s) ? s : ("https://" + s);
      var u = new URL(withProto);
      return u.hostname.replace(/^www\./, "").replace(/^app\./, "");
    } catch (e) {
      return s.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0].split("?")[0];
    }
  }

  function findDuplicateOpenForaTagCard(itemsToCheck) {
    var openCards = (window.allTickets || []).filter(function(t) {
      return t && t.status === "Em andamento" && t.solicitacao === "Cobrança fora da TAG";
    });
    for (var i = 0; i < itemsToCheck.length; i++) {
      var candPlate = normalizePlateCode(itemsToCheck[i].plate);
      var candConc = extractConcessionaireKeyFromUrl(itemsToCheck[i].link);
      if (!candPlate || !candConc) continue;

      for (var j = 0; j < openCards.length; j++) {
        var oc = openCards[j];
        var existingPairs = [];
        if (oc.foraTagJson) {
          try {
            var arr = JSON.parse(oc.foraTagJson);
            if (Array.isArray(arr)) existingPairs = arr;
          } catch (eP) {}
        }
        if (!existingPairs.length) {
          var pls = String(oc.vpoPlates || oc.description || "").match(/[A-Z]{3}[-]?[0-9][A-Z0-9][0-9]{2}/gi) || [];
          var lks = String(oc.bitrixLink || oc.description || "").match(/https?:\/\/[^\s,;)"']+/gi) || [];
          pls.forEach(function(p) {
            existingPairs.push({ plate: p, link: lks[0] || oc.bitrixLink || "" });
          });
        }
        for (var k = 0; k < existingPairs.length; k++) {
          var exPlate = normalizePlateCode(existingPairs[k].plate);
          var exConc = extractConcessionaireKeyFromUrl(existingPairs[k].link);
          if (exPlate === candPlate && exConc && exConc === candConc) {
            return {
              plate: candPlate,
              concessionaire: candConc,
              existingTicket: oc
            };
          }
        }
      }
    }
    return null;
  }

  async function extractMoveMaisPdfPassages(arrayBuffer) {
    if (!window.pdfjsLib) return [];
    var pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    var extracted = [];

    for (var p = 1; p <= pdf.numPages; p++) {
      var page = await pdf.getPage(p);
      var tc = await page.getTextContent();
      var items = tc.items.map(function(it) {
        return {
          str: String(it.str || "").trim(),
          x: it.transform ? it.transform[4] : 0,
          y: it.transform ? it.transform[5] : 0
        };
      }).filter(function(it) { return it.str.length > 0; });

      var anchors = items.filter(function(it) {
        return it.x < 75 && /^\d{10,13}$/.test(it.str);
      }).sort(function(a, b) { return b.y - a.y; });

      anchors.forEach(function(anc, aIdx) {
        var topBound = aIdx === 0 ? (anc.y + 24) : ((anchors[aIdx - 1].y + anc.y) / 2);
        var botBound = aIdx === anchors.length - 1 ? (anc.y - 26) : ((anc.y + anchors[aIdx + 1].y) / 2);

        var band = items.filter(function(it) { return it.y <= topBound && it.y >= botBound; })
                        .sort(function(a, b) { return (Math.abs(b.y - a.y) > 2 ? (b.y - a.y) : (a.x - b.x)); });

        var procTokens = [], occTokens = [], plateTokens = [], catTokens = [], concTokens = [], locTokens = [], valTokens = [];
        band.forEach(function(w) {
          if (w.x >= 72 && w.x < 148) procTokens.push(w.str);
          else if (w.x >= 148 && w.x < 208) occTokens.push(w.str);
          else if (w.x >= 260 && w.x < 312) plateTokens.push(w.str);
          else if (w.x >= 312 && w.x < 362) catTokens.push(w.str);
          else if (w.x >= 362 && w.x < 438) concTokens.push(w.str);
          else if (w.x >= 438 && w.x < 508) locTokens.push(w.str);
          else if (w.x >= 508 && w.x < 565) valTokens.push(w.str);
        });

        var plateStr = (plateTokens.join("").match(/[A-Z]{3}[0-9][A-Z0-9][0-9]{2}/i) || [plateTokens.join(" ")])[0].toUpperCase();
        var catFull = catTokens.join(" ");
        var axleMatch = catFull.match(/(\d+)\s*eixo/i) || catFull.match(/CAT0?(\d+)/i);
        var axleNum = axleMatch ? axleMatch[1] : (catFull || "-");
        var concStr = concTokens.join(" ").trim();
        var locStr = locTokens.join(" ").replace(/\s*-\s*/g, " - ").trim();
        var plazaFull = [concStr, locStr].filter(Boolean).join(" - ") || "-";

        extracted.push({
          txId: anc.str,
          procDate: procTokens.join(" ").trim() || "-",
          dateTime: occTokens.join(" ").trim() || procTokens.join(" ").trim() || "-",
          plate: plateStr || "-",
          axleCharged: axleNum,
          plaza: plazaFull,
          value: valTokens.join(" ").trim() || "",
          axleCorrect: ""
        });
      });

      // Fallback genérico para PDFs de faturas/relatórios com layout livre (filtra placa, data/hora, valor, praça)
      if (!extracted.length) {
        var fullPageText = items.map(function(i) { return i.str; }).join(" ");
        var freeRows = parseFreeTextDuplicatePassages(fullPageText);
        freeRows.forEach(function(fr) { extracted.push(fr); });
      }
    }
    return extracted;
  }

  function parseFreeTextDuplicatePassages(rawText) {
    var text = String(rawText || "");
    var plates = text.match(/\b[A-Z]{3}[-]?[0-9][A-Z0-9][0-9]{2}\b/gi) || [];
    var dates = text.match(/\b\d{2}\/\d{2}\/\d{2,4}(?:\s+\d{2}:\d{2}(?::\d{2})?)?\b/g) || [];
    var values = text.match(/(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}/g) || [];
    if (!plates.length && !dates.length && !values.length) return [];
    return [{
      txId: "-",
      plate: plates[0] ? normalizePlateCode(plates[0]) : "",
      dateTime: dates[0] || "",
      plaza: "",
      value: values.slice(0, 2).join(" / "),
      axleCharged: "-",
      axleCorrect: ""
    }];
  }

  function parseTabularContestText(text) {
    var lines = String(text || "").split(/\r?\n/).map(function(l) { return l.trim(); }).filter(Boolean);
    if (lines.length < 2) return parseFreeTextDuplicatePassages(text);
    var sep = lines[0].indexOf(";") !== -1 ? ";" : (lines[0].indexOf("\t") !== -1 ? "\t" : ",");
    var hdr = lines[0].split(sep).map(function(h) { return h.replace(/^["']|["']$/g, "").trim().toLowerCase(); });
    var iTx = hdr.findIndex(function(h) { return /transaction|^id$/i.test(h); });
    var iPr = hdr.findIndex(function(h) { return /processamento/i.test(h); });
    var iOc = hdr.findIndex(function(h) { return /ocorr[eê]ncia|data/i.test(h); });
    var iPl = hdr.findIndex(function(h) { return /placa/i.test(h); });
    var iCt = hdr.findIndex(function(h) { return /categoria|eixo/i.test(h); });
    var iCn = hdr.findIndex(function(h) { return /concession[aá]ria|local|pra[cç]a/i.test(h); });
    var iVl = hdr.findIndex(function(h) { return /valor/i.test(h); });

    var out = [];
    for (var r = 1; r < lines.length; r++) {
      var cols = lines[r].split(sep).map(function(c) { return c.replace(/^["']|["']$/g, "").trim(); });
      var pl = (iPl >= 0 ? cols[iPl] : lines[r]).match(/\b[A-Z]{3}[-]?[0-9][A-Z0-9][0-9]{2}\b/i);
      if (!pl) continue;
      var catRaw = iCt >= 0 ? cols[iCt] : "";
      var axM = catRaw.match(/(\d+)\s*eixo/i) || catRaw.match(/CAT0?(\d+)/i) || catRaw.match(/\b(\d+)\b/);
      out.push({
        txId: iTx >= 0 ? (cols[iTx] || "-") : ((lines[r].match(/\b\d{10,13}\b/) || ["-"])[0]),
        procDate: iPr >= 0 ? (cols[iPr] || "-") : "-",
        dateTime: iOc >= 0 ? (cols[iOc] || "-") : "-",
        plate: pl[0].replace("-", "").toUpperCase(),
        axleCharged: axM ? axM[1] : (catRaw || "-"),
        plaza: iCn >= 0 ? (cols[iCn] || "-") : "-",
        value: iVl >= 0 ? (cols[iVl] || "") : "",
        axleCorrect: ""
      });
    }
    return out;
  }

  function filterDuplicateSameDateTimeRows(rows) {
    if (!Array.isArray(rows) || rows.length <= 2) return rows;
    // Se o relatório tiver várias passagens da placa, prioriza automaticamente as que compartilham mesma placa + data/hora/minuto
    var keyCounts = {};
    rows.forEach(function(r) {
      var dtMin = String(r.dateTime || "").trim().slice(0, 16);
      var k = (r.plate || "") + "|" + dtMin;
      if (dtMin && dtMin !== "-") keyCounts[k] = (keyCounts[k] || 0) + 1;
    });
    var dupMatches = rows.filter(function(r) {
      var dtMin = String(r.dateTime || "").trim().slice(0, 16);
      return keyCounts[(r.plate || "") + "|" + dtMin] > 1;
    });
    return dupMatches.length > 0 ? dupMatches : rows;
  }

  async function handleContestFilesSelected(fileList) {
    if (!fileList || !fileList.length) return;
    var sub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";

    for (var i = 0; i < fileList.length; i++) {
      var file = fileList[i];
      var b64 = await new Promise(function(res, rej) {
        var rd = new FileReader();
        rd.onload = function() { var s = String(rd.result || ""); res(s.indexOf(",") !== -1 ? s.split(",")[1] : s); };
        rd.onerror = rej;
        rd.readAsDataURL(file);
      });

      var ext = (file.name.split(".").pop() || "").toLowerCase();
      var isImage = /^(png|jpg|jpeg|webp|gif|bmp)$/i.test(ext) || /^image\//i.test(file.type || "");
      var parsedRows = [];

      try {
        if (!isImage) {
          if (ext === "pdf") {
            var buf = await file.arrayBuffer();
            parsedRows = await extractMoveMaisPdfPassages(buf);
          } else if ((ext === "xlsx" || ext === "xls") && window.XLSX) {
            var ab = await file.arrayBuffer();
            var wb = XLSX.read(ab, { type: "array" });
            var csv = XLSX.utils.sheet_to_csv(wb.Sheets[wb.SheetNames[0]], { FS: ";" });
            parsedRows = parseTabularContestText(csv);
          } else {
            var txt = await file.text();
            parsedRows = parseTabularContestText(txt);
          }
        } else {
          // Extrai placa do nome da imagem caso exista (ex.: print_ABC1D23.png) e cria linha editável pronta
          var namePlate = (file.name.match(/[A-Z]{3}[-]?[0-9][A-Z0-9][0-9]{2}/i) || [""])[0];
          if (!contestRows.length) {
            parsedRows = [{
              txId: "-",
              plate: namePlate ? normalizePlateCode(namePlate) : "",
              plaza: "",
              dateTime: "",
              value: "",
              axleCharged: "-",
              axleCorrect: ""
            }];
          }
        }
      } catch (err) {
        console.warn("Falha ao ler arquivo de contestação:", err);
      }

      if (sub === "DUPLICIDADE" && parsedRows.length > 2) {
        parsedRows = filterDuplicateSameDateTimeRows(parsedRows);
      }

      if (!contestFiles.some(function(f) { return f.name === file.name && f.size === file.size; })) {
        contestFiles.push({ name: file.name, size: file.size, mimeType: file.type || (isImage ? "image/png" : "application/pdf"), base64: b64 });
      }
      parsedRows.forEach(function(nr) {
        var dup = contestRows.some(function(er) {
          return er.txId && er.txId !== "-" && er.txId === nr.txId && er.plate === nr.plate;
        });
        if (!dup) contestRows.push(nr);
      });
    }

    if (sub === "DUPLICIDADE" && !contestRows.length) {
      contestRows.push({ txId: "-", plate: "", plaza: "", dateTime: "", value: "", axleCharged: "-", axleCorrect: "" });
    }

    renderContestModalRows();
    syncContestInternalNoteOnly();
  }

  window.v110RemoveContestFile = function(idx) {
    contestFiles.splice(idx, 1);
    if (!contestFiles.length) contestRows = [];
    renderContestModalRows();
    syncContestInternalNoteOnly();
  };

  window.v110SetContestRowAxle = function(idx, val) {
    if (contestRows[idx]) contestRows[idx].axleCorrect = val;
  };

  window.v110UpdateContestRowField = function(idx, field, val) {
    if (!contestRows[idx]) return;
    contestRows[idx][field] = field === "plate" ? normalizePlateCode(val) : val;
  };

  window.v110AddContestDupRow = function() {
    contestRows.push({ txId: "-", plate: "", plaza: "", dateTime: "", value: "", axleCharged: "-", axleCorrect: "" });
    renderContestModalRows();
  };

  window.v110RemoveContestRow = function(idx) {
    contestRows.splice(idx, 1);
    renderContestModalRows();
  };

  window.v110ApplyContestAxleAll = function() {
    var v = (document.getElementById("v110MasterAxle") || {}).value;
    if (!v) return;
    contestRows.forEach(function(r) { r.axleCorrect = v; });
    renderContestModalRows();
  };

  function syncContestInternalNoteOnly() {
    var descEl = document.getElementById("modalDescInput");
    var obsEl = document.getElementById("v110ContestInternalObs");
    if (!descEl) return;
    var obs = (obsEl ? obsEl.value : "").trim();
    descEl.value = obs || ("Contestação registrada (" + Math.max(1, contestRows.length) + " registro(s)).");
  }

  function renderContestModalRows() {
    var filesBox = document.getElementById("v110ContestFilesPills");
    var batchBar = document.getElementById("v110ContestBatchBar");
    var listEl = document.getElementById("v110ContestPlatesOnlyList");
    var dupAddBtn = document.getElementById("v110BtnAddDupRow");
    var dzHint = document.getElementById("v110ContestDropHint");
    var sub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";

    if (dzHint) {
      dzHint.textContent = sub === "DUPLICIDADE"
        ? "Aceita foto/print da passagem duplicada (PNG, JPG ou Ctrl+V) e relatório PDF, CSV ou Excel"
        : "Aceita 1 ou mais extratos PDF MoveMais, CSV, Excel ou imagem";
    }

    if (filesBox) {
      filesBox.innerHTML = contestFiles.map(function(f, i) {
        return '<div class="v68-file-pill" style="margin-top:5px;">' +
                 '<span>📎 <strong>' + escapeHtml(f.name) + '</strong></span>' +
                 '<button type="button" class="btn-stamp" onclick="window.v110RemoveContestFile(' + i + ')">✕</button>' +
               '</div>';
      }).join("");
    }

    if (batchBar) batchBar.style.display = (sub === "DIVERGENCIA_EIXOS" && contestRows.length > 0) ? "flex" : "none";
    if (dupAddBtn) dupAddBtn.style.display = (sub === "DUPLICIDADE") ? "inline-flex" : "none";
    if (!listEl) return;

    if (sub === "DUPLICIDADE") {
      if (!contestRows.length) {
        contestRows.push({ txId: "-", plate: "", plaza: "", dateTime: "", value: "", axleCharged: "-", axleCorrect: "" });
      }
      listEl.innerHTML =
        '<div style="font-size:10.5px;font-weight:700;color:var(--ref-green);margin-top:4px;">Dados filtrados da passagem em duplicidade (confira ou preencha se veio de foto/print):</div>' +
        contestRows.map(function(r, idx) {
          return (
            '<div class="v110-dup-row-card">' +
              '<input class="edit-input" type="text" placeholder="Placa *" maxlength="8" value="' + escapeHtml(r.plate === "-" ? "" : (r.plate || "")) + '" oninput="this.value=this.value.toUpperCase();window.v110UpdateContestRowField(' + idx + ',\'plate\',this.value)" />' +
              '<input class="edit-input" type="text" placeholder="Local / Concessionária / Praça *" value="' + escapeHtml(r.plaza === "-" ? "" : (r.plaza || "")) + '" oninput="window.v110UpdateContestRowField(' + idx + ',\'plaza\',this.value)" />' +
              '<input class="edit-input" type="text" placeholder="Data / Hora *" value="' + escapeHtml(r.dateTime === "-" ? "" : (r.dateTime || "")) + '" oninput="window.v110UpdateContestRowField(' + idx + ',\'dateTime\',this.value)" />' +
              '<input class="edit-input" type="text" placeholder="Valores (R$) *" value="' + escapeHtml(r.value === "-" ? "" : (r.value || "")) + '" oninput="window.v110UpdateContestRowField(' + idx + ',\'value\',this.value)" />' +
              (contestRows.length > 1
                ? ('<button type="button" class="btn-stamp" title="Remover linha" onclick="window.v110RemoveContestRow(' + idx + ')">✕</button>')
                : '<span></span>') +
            '</div>'
          );
        }).join("");
      return;
    }

    if (sub !== "DIVERGENCIA_EIXOS" || !contestRows.length) {
      listEl.innerHTML = contestRows.length ? ('<div style="font-size:11.5px;color:var(--ref-green);">' + contestRows.length + ' passagem(ns) carregada(s) para envio.</div>') : "";
      return;
    }

    listEl.innerHTML = contestRows.map(function(r, idx) {
      return (
        '<div class="v85-plate-row" style="grid-template-columns: 1fr 145px;">' +
          '<div style="font-size:12.5px;display:flex;align-items:center;gap:10px;">' +
            '<strong>' + escapeHtml(r.plate) + '</strong>' +
            '<span style="color:var(--text-muted);font-size:11.5px;">Eixo cobrado: <strong style="color:var(--ref-text);">' + escapeHtml(r.axleCharged) + '</strong></span>' +
          '</div>' +
          '<select class="field-select" onchange="window.v110SetContestRowAxle(' + idx + ', this.value)">' +
            '<option value="">Eixo correto *</option>' +
            [2,3,4,5,6,7,8,9,10].map(function(n) {
              return '<option value="' + n + '"' + (String(r.axleCorrect) === String(n) ? " selected" : "") + '>' + n + ' eixos</option>';
            }).join("") +
          '</select>' +
        '</div>'
      );
    }).join("");
  }

  function ensureContestStep3Dom() {
    var form = document.getElementById("newDemandForm");
    if (!form || document.getElementById("v110ContestBox")) return;

    var box = document.createElement("div");
    box.id = "v110ContestBox";
    box.className = "form-col-full";
    box.style.cssText = "display:none;flex-direction:column;gap:10px;";
    box.innerHTML =
      '<div id="v110ContestEmailSlot"></div>' +
      '<div>' +
        '<label class="edit-label">Tipo de contestação *</label>' +
        '<select class="edit-select" id="v110ContestSubtype" onchange="window.v110OnSubtypeChange()">' +
          '<option value="DIVERGENCIA_EIXOS">Cobrança de eixo indevido</option>' +
          '<option value="DUPLICIDADE">Cobrança em duplicidade</option>' +
          '<option value="AUTUACAO">Autuação</option>' +
        '</select>' +
      '</div>' +
      '<div id="v110ContestUploadSection" class="v68-vpo-section-block">' +
        '<div class="v85-dropzone" id="v110ContestDropzone">' +
          '<strong>📥 Arraste arquivo(s) ou foto/print aqui, clique para importar ou cole (Ctrl+V)</strong>' +
          '<div id="v110ContestDropHint" style="font-size:11px;color:var(--text-muted);margin-top:3px;">Aceita extratos PDF MoveMais, CSV, Excel ou foto/print da passagem</div>' +
        '</div>' +
        '<input type="file" id="v110ContestFileInput" accept=".pdf,.csv,.xlsx,.xls,.txt,.png,.jpg,.jpeg,.webp" multiple style="display:none;" />' +
        '<div id="v110ContestFilesPills"></div>' +
        '<div id="v110ContestBatchBar" style="display:none;gap:8px;align-items:center;margin-top:6px;">' +
          '<select class="edit-select" id="v110MasterAxle" style="flex:1;">' +
            '<option value="">Selecionar eixo correto para todas...</option>' +
            [2,3,4,5,6,7,8,9,10].map(function(n) { return '<option value="' + n + '">' + n + ' eixos</option>'; }).join("") +
          '</select>' +
          '<button type="button" class="btn-stamp" onclick="window.v110ApplyContestAxleAll()">Aplicar em todas</button>' +
        '</div>' +
        '<div id="v110ContestPlatesOnlyList" style="display:flex;flex-direction:column;gap:6px;max-height:230px;overflow-y:auto;margin-top:4px;"></div>' +
        '<div><button type="button" class="btn-stamp" id="v110BtnAddDupRow" style="display:none;" onclick="window.v110AddContestDupRow()">+ Adicionar passagem</button></div>' +
      '</div>' +
      '<div>' +
        '<label class="edit-label">Informações adicionais / Observações (Nota interna — não vai no e-mail)</label>' +
        '<textarea class="edit-textarea" id="v110ContestInternalObs" rows="2" placeholder="Anotação interna da equipe (opcional)..." oninput="window.v110SyncContestObs()"></textarea>' +
      '</div>';

    var summaryBox = document.getElementById("v59SummaryBox");
    if (summaryBox && summaryBox.parentNode === form) form.insertBefore(box, summaryBox);
    else form.appendChild(box);

    var dz = document.getElementById("v110ContestDropzone");
    var fi = document.getElementById("v110ContestFileInput");
    if (dz && fi) {
      dz.addEventListener("click", function() { fi.click(); });
      dz.addEventListener("dragover", function(e) { e.preventDefault(); dz.classList.add("is-dragover"); });
      dz.addEventListener("dragleave", function() { dz.classList.remove("is-dragover"); });
      dz.addEventListener("drop", function(e) {
        e.preventDefault(); dz.classList.remove("is-dragover");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) handleContestFilesSelected(e.dataTransfer.files);
      });
      fi.addEventListener("change", function() {
        if (fi.files && fi.files.length) handleContestFilesSelected(fi.files);
        fi.value = "";
      });
    }

    // Suporte a Ctrl+V de print/foto diretamente na Etapa 3 de Contestação
    document.addEventListener("paste", function(ev) {
      var cBox = document.getElementById("v110ContestBox");
      if (!cBox || cBox.style.display === "none") return;
      var items = ev.clipboardData && ev.clipboardData.items;
      if (!items) return;
      var files = [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].kind === "file") {
          var f = items[i].getAsFile();
          if (f) files.push(f);
        }
      }
      if (files.length > 0) {
        handleContestFilesSelected(files);
        showToast("Print/arquivo colado na contestação!");
      }
    });
  }

  // =========================================================================
  // COBRANÇA FORA DA TAG — DOM E CONTROLES DINÂMICOS (PLACA + LINK COM BOTÃO "+")
  // =========================================================================
  function renderForaTagRows() {
    var wrap = document.getElementById("v110ForaTagRowsWrap");
    if (!wrap) return;
    if (!foraTagItems.length) foraTagItems = [{ plate: "", link: "" }];
    wrap.innerHTML = foraTagItems.map(function(it, idx) {
      return (
        '<div class="v110-foratag-row">' +
          '<input class="edit-input" type="text" maxlength="8" placeholder="Placa * (ex: RAJ1F18)" value="' + escapeHtml(it.plate || "") + '" oninput="this.value=this.value.toUpperCase();window.v110SetForaTagField(' + idx + ',\'plate\',this.value)" />' +
          '<input class="edit-input" type="url" placeholder="Link da plataforma da concessionária * (https://...)" value="' + escapeHtml(it.link || "") + '" oninput="window.v110SetForaTagField(' + idx + ',\'link\',this.value)" />' +
          (foraTagItems.length > 1
            ? ('<button type="button" class="btn-stamp" title="Remover placa" onclick="window.v110RemoveForaTagRow(' + idx + ')">✕</button>')
            : '<span></span>') +
        '</div>'
      );
    }).join("");
    syncForaTagInternalDesc();
  }

  window.v110SetForaTagField = function(idx, field, val) {
    if (!foraTagItems[idx]) return;
    foraTagItems[idx][field] = field === "plate" ? normalizePlateCode(val) : String(val || "").trim();
    // Auto-extrai placa da URL caso o link contenha ?licensePlates=RAJ1F18 e a placa esteja vazia
    if (field === "link" && !foraTagItems[idx].plate) {
      var mPl = String(val || "").match(/licensePlates?=([A-Z]{3}[0-9][A-Z0-9][0-9]{2})/i);
      if (mPl) {
        foraTagItems[idx].plate = normalizePlateCode(mPl[1]);
        renderForaTagRows();
        return;
      }
    }
    syncForaTagInternalDesc();
  };

  window.v110AddForaTagRow = function() {
    foraTagItems.push({ plate: "", link: "" });
    renderForaTagRows();
  };

  window.v110RemoveForaTagRow = function(idx) {
    if (foraTagItems.length <= 1) return;
    foraTagItems.splice(idx, 1);
    renderForaTagRows();
  };

  function syncForaTagInternalDesc() {
    var descEl = document.getElementById("modalDescInput");
    var obsEl = document.getElementById("v110ForaTagInternalObs");
    if (!descEl) return;
    var obs = (obsEl ? obsEl.value : "").trim();
    descEl.value = obs || ("Cobrança fora da TAG (" + foraTagItems.length + " placa(s)).");
  }
  window.v110SyncForaTagObs = syncForaTagInternalDesc;

  function ensureForaTagStep3Dom() {
    var form = document.getElementById("newDemandForm");
    if (!form || document.getElementById("v110ForaTagBox")) return;

    var box = document.createElement("div");
    box.id = "v110ForaTagBox";
    box.className = "form-col-full";
    box.style.cssText = "display:none;flex-direction:column;gap:10px;";
    box.innerHTML =
      '<div id="v110ForaTagEmailSlot"></div>' +
      '<div class="v68-vpo-section-block">' +
        '<div class="v68-vpo-block-title">Placa(s) e Plataforma(s) da Concessionária</div>' +
        '<div style="display:grid;grid-template-columns:135px 1fr 32px;gap:8px;font-size:10.5px;font-weight:700;color:var(--ref-text-muted);padding:0 2px;">' +
          '<span>Placa *</span><span>Link da plataforma da concessionária *</span><span></span>' +
        '</div>' +
        '<div id="v110ForaTagRowsWrap" style="display:flex;flex-direction:column;gap:7px;"></div>' +
        '<div style="margin-top:4px;">' +
          '<button type="button" class="btn-stamp" onclick="window.v110AddForaTagRow()" style="padding:5px 12px;font-size:11.5px;">+ Adicionar placa e link</button>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<label class="edit-label">Observações internas (opcional — não vai no e-mail)</label>' +
        '<textarea class="edit-textarea" id="v110ForaTagInternalObs" rows="2" placeholder="Anotação interna da equipe (opcional)..." oninput="window.v110SyncForaTagObs()"></textarea>' +
      '</div>';

    var summaryBox = document.getElementById("v59SummaryBox");
    if (summaryBox && summaryBox.parentNode === form) form.insertBefore(box, summaryBox);
    else form.appendChild(box);

    renderForaTagRows();
  }

  window.v110ValidateStep3Custom = function(servName, emailVal) {
    var emailInp = document.getElementById("modalClientEmailInput");
    var validEmails = String(emailVal || "").split(/[,;]+/).map(function(s) { return s.trim(); }).filter(function(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); });

    if (servName === "Contestação") {
      if (!validEmails.length) {
        showToast("Informe um e-mail válido do cliente.", true);
        if (emailInp) emailInp.focus();
        return false;
      }
      var sub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";
      if (sub === "DUPLICIDADE") {
        if (!contestFiles.length) {
          showToast("Importe o arquivo ou foto/print da passagem em duplicidade.", true);
          return false;
        }
        var validDupRows = contestRows.filter(function(r) {
          return normalizePlateCode(r.plate).length >= 7 && String(r.plaza || "").trim() && String(r.dateTime || "").trim() && String(r.value || "").trim();
        });
        if (!validDupRows.length) {
          showToast("Preencha Placa, Local/Concessionária/Praça, Data/Hora e Valores da passagem duplicada.", true);
          return false;
        }
      } else if (sub === "DIVERGENCIA_EIXOS") {
        if (!contestFiles.length && !contestRows.length) {
          showToast("Importe o extrato com as passagens para contestação.", true);
          return false;
        }
        var missingAxle = contestRows.some(function(r) { return !String(r.axleCorrect || "").trim(); });
        if (contestRows.length > 0 && missingAxle) {
          showToast("Selecione o eixo correto para todas as passagens importadas.", true);
          return false;
        }
      }
      syncContestInternalNoteOnly();
      return true;
    }

    if (servName === "Cobrança fora da TAG") {
      if (!validEmails.length) {
        showToast("Informe um e-mail válido do cliente.", true);
        if (emailInp) emailInp.focus();
        return false;
      }
      var cleanItems = foraTagItems.map(function(it) {
        return { plate: normalizePlateCode(it.plate), link: String(it.link || "").trim() };
      }).filter(function(it) { return it.plate || it.link; });

      if (!cleanItems.length) {
        showToast("Informe ao menos uma placa e o link da plataforma da concessionária.", true);
        return false;
      }
      for (var i = 0; i < cleanItems.length; i++) {
        if (cleanItems[i].plate.length < 7) {
          showToast("Informe uma placa válida (7 caracteres) na linha " + (i + 1) + ".", true);
          return false;
        }
        if (!cleanItems[i].link || cleanItems[i].link.indexOf(".") === -1) {
          showToast("Informe o link da plataforma da concessionária na linha " + (i + 1) + ".", true);
          return false;
        }
      }

      // Trava / Alerta de segurança contra card duplicado em aberto (mesma placa + concessionária)
      var dupInfo = findDuplicateOpenForaTagCard(cleanItems);
      if (dupInfo) {
        var ex = dupInfo.existingTicket;
        var alertMsg =
          "⚠️ ALERTA DE DUPLICIDADE\n\n" +
          "Já existe um card EM ABERTO para a placa " + dupInfo.plate + " na concessionária " + dupInfo.concessionaire + ":\n" +
          "• Cliente: " + (ex.client || "-") + "\n" +
          "• Protocolo: " + (ex.ipProtocol || ex.id) + "\n" +
          "• Aberto em: " + (ex.startDate || "-") + "\n\n" +
          "Deseja prosseguir mesmo assim e abrir um novo card?";
        showToast("Alerta: Placa " + dupInfo.plate + " já possui card em aberto nesta concessionária!", true);
        if (!window.confirm(alertMsg)) {
          return false;
        }
      }

      syncForaTagInternalDesc();
      return true;
    }

    return null;
  };

  window.v110AppendSummaryRows = function(servVal, rows) {
    if (servVal === "Contestação") {
      var sub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";
      var subLabels = { "DIVERGENCIA_EIXOS": "Cobrança de eixo indevido", "DUPLICIDADE": "Cobrança em duplicidade", "AUTUACAO": "Autuação" };
      rows.push(["Tipo de contestação", subLabels[sub] || sub]);
      rows.push(["Passagens / Registros", String(contestRows.length || 1)]);
      var pls = Array.from(new Set(contestRows.map(function(r) { return r.plate; }).filter(function(p) { return p && p !== "-"; })));
      if (pls.length) rows.push(["Placa(s)", pls.join(", ")]);
      if (contestFiles.length) rows.push(["Anexo(s)", contestFiles.map(function(f) { return f.name; }).join(", ")]);
      var obs = (document.getElementById("v110ContestInternalObs")?.value || "").trim();
      if (obs) rows.push(["Nota interna", obs]);
      return true;
    }
    if (servVal === "Cobrança fora da TAG") {
      var validFt = foraTagItems.filter(function(x) { return x.plate || x.link; });
      validFt.forEach(function(it, idx) {
        rows.push(["Placa " + (idx + 1), (it.plate || "-") + " → " + (it.link || "-")]);
      });
      var obsFt = (document.getElementById("v110ForaTagInternalObs")?.value || "").trim();
      if (obsFt) rows.push(["Nota interna", obsFt]);
      return true;
    }
    return false;
  };

  window.v110OnSubtypeChange = function() {
    var sub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";
    if (sub === "DUPLICIDADE" && !contestRows.length) {
      contestRows.push({ txId: "-", plate: "", plaza: "", dateTime: "", value: "", axleCharged: "-", axleCorrect: "" });
    }
    renderContestModalRows();
    syncContestInternalNoteOnly();
  };
  window.v110SyncContestObs = syncContestInternalNoteOnly;

  function syncContestAndForaTagWizardView() {
    attachPhoneMasks();
    ensureContestStep3Dom();
    ensureForaTagStep3Dom();
    var form = document.getElementById("newDemandForm");
    var cBox = document.getElementById("v110ContestBox");
    var ftBox = document.getElementById("v110ForaTagBox");
    if (!form || !cBox || !ftBox) return;

    var retInp = document.getElementById("modalReturnDateInput");
    if (retInp && retInp.parentElement) retInp.parentElement.style.display = "none";

    var prod = String(document.getElementById("modalProductSelect")?.value || "").toUpperCase();
    var serv = String(document.getElementById("modalServiceSelect")?.value || "");
    var activeStep = form.querySelector(".v59-step-indicator.active");
    var stepText = activeStep ? (activeStep.textContent || "") : "";
    var isStep2 = /2|classifica/i.test(stepText);
    var isStep3 = /3|dados/i.test(stepText);

    // Etapa 2: Contestação e Cobrança fora da TAG aceitam APENAS MoveMais e Conect
    var terSel = document.getElementById("modalTerceiroSelect");
    if (terSel && isStep2 && (serv === "Contestação" || serv === "Cobrança fora da TAG")) {
      Array.from(terSel.options).forEach(function(o) {
        if (!o.value) return;
        var isAllowed = (o.value === "MoveMais" || o.value === "Conect" || o.value === "ConnectCar");
        o.style.display = isAllowed ? "" : "none";
      });
      if (terSel.value !== "MoveMais" && terSel.value !== "Conect" && terSel.value !== "ConnectCar") {
        terSel.value = "MoveMais";
      }
    } else if (terSel && isStep2) {
      Array.from(terSel.options).forEach(function(o) { o.style.display = ""; });
    }

    var emailInp = document.getElementById("modalClientEmailInput");
    var emailWrap = emailInp ? emailInp.parentElement : null;
    var isPed = prod.indexOf("PED") !== -1;

    if (isPed && serv === "Contestação" && isStep3) {
      ftBox.style.display = "none";
      var emailSlot = document.getElementById("v110ContestEmailSlot");
      if (emailSlot && emailWrap && emailWrap.parentElement !== emailSlot) emailSlot.appendChild(emailWrap);
      if (emailWrap) emailWrap.style.display = "block";

      var hc = document.getElementById("v45HelperContainer");
      if (hc) hc.style.display = "none";
      var linkGrp = document.getElementById("modalLinkGroup");
      if (linkGrp) linkGrp.style.display = "none";
      var descWrap = document.getElementById("modalDescInput")?.parentElement;
      if (descWrap) descWrap.style.display = "none";

      syncContestInternalNoteOnly();
      cBox.style.display = "flex";
    } else if (isPed && serv === "Cobrança fora da TAG" && isStep3) {
      cBox.style.display = "none";
      var ftEmailSlot = document.getElementById("v110ForaTagEmailSlot");
      if (ftEmailSlot && emailWrap && emailWrap.parentElement !== ftEmailSlot) ftEmailSlot.appendChild(emailWrap);
      if (emailWrap) emailWrap.style.display = "block";

      var hc2 = document.getElementById("v45HelperContainer");
      if (hc2) hc2.style.display = "none";
      var linkGrp2 = document.getElementById("modalLinkGroup");
      if (linkGrp2) linkGrp2.style.display = "none";
      var descWrap2 = document.getElementById("modalDescInput")?.parentElement;
      if (descWrap2) descWrap2.style.display = "none";

      syncForaTagInternalDesc();
      ftBox.style.display = "flex";
    } else {
      cBox.style.display = "none";
      ftBox.style.display = "none";
    }
  }

  var origOpenNewModal = window.openNewModal;
  if (typeof origOpenNewModal === "function") {
    window.openNewModal = function() {
      contestFiles = [];
      contestRows = [];
      foraTagItems = [{ plate: "", link: "" }];
      var r = origOpenNewModal.apply(this, arguments);
      var obsEl = document.getElementById("v110ContestInternalObs");
      if (obsEl) obsEl.value = "";
      var ftObsEl = document.getElementById("v110ForaTagInternalObs");
      if (ftObsEl) ftObsEl.value = "";
      var subEl = document.getElementById("v110ContestSubtype");
      if (subEl) subEl.value = "DIVERGENCIA_EIXOS";
      renderContestModalRows();
      renderForaTagRows();
      setTimeout(syncContestAndForaTagWizardView, 20);
      return r;
    };
  }

  var origFetch = window.fetch;
  window.fetch = function(url, opts) {
    try {
      if (opts && typeof opts.body === "string" && opts.body.indexOf('"action":"create"') !== -1) {
        var parsed = JSON.parse(opts.body);
        if (parsed && parsed.ticket) {
          if (parsed.ticket.contact) parsed.ticket.contact = formatPhoneStateDddNumber(parsed.ticket.contact);
          parsed.internalNotesOnly = true;
          if (parsed.vpoExtraNotes) parsed.vpoExtraNotes = "";
          var now = new Date();
          var op = typeof window.v61CleanOperatorName === "function" ? window.v61CleanOperatorName(parsed.ticket.operator) : (parsed.ticket.operator || "Operador");
          parsed.actingOperator = op;

          if (parsed.ticket.solicitacao === "Contestação") {
            var internalObs = (document.getElementById("v110ContestInternalObs")?.value || "").trim();
            var cSub = (document.getElementById("v110ContestSubtype") || {}).value || "DIVERGENCIA_EIXOS";
            var cleanRows = contestRows.filter(function(r) { return (r.plate && r.plate !== "-") || r.txId !== "-" || r.plaza; });
            var qtd = Math.max(1, cleanRows.length);

            var cDescParts = [];
            cDescParts.push("[" + nowStampWithSeconds(new Date(now.getTime() + 2000)) + " - " + op + " • E-mail]: Solicitação de contestação enviada por e-mail para " + displayPartnerLabel(parsed.ticket.terceiro || "MoveMais") + " (" + qtd + " registro(s)).");
            if (String(parsed.ticket.clientEmail || "").trim()) {
              cDescParts.push("[" + nowStampWithSeconds(new Date(now.getTime() + 1000)) + " - " + op + " • E-mail]: Confirmação de abertura de contestação enviada por e-mail ao cliente.");
            }
            if (internalObs) {
              cDescParts.push("[" + nowStampWithSeconds(now) + " - " + op + " • Nota]: " + internalObs);
            }

            parsed.ticket.description = cDescParts.join("\n\n");
            parsed.ticket.emailHistoryLogs = [];
            parsed.ticket.contestSubtype = cSub;
            parsed.ticket.vpoStatus = "WAITING_PARTNER";
            parsed.ticket.vpoPlates = Array.from(new Set(cleanRows.map(function(r) { return r.plate; }).filter(Boolean))).join(", ");
            if (cleanRows[0]) {
              parsed.ticket.contestTransactionId = cleanRows[0].txId || "";
              parsed.ticket.contestAxleCharged = cleanRows[0].axleCharged || "";
              if (cSub === "DUPLICIDADE" && cleanRows[0].value) parsed.ticket.value = cleanRows[0].value;
            }
            parsed.contestRows = cleanRows;
            parsed.contestAttachments = contestFiles.map(function(f) {
              return { name: f.name, mimeType: f.mimeType, base64: f.base64 };
            });
            parsed.notifyClient = !!String(parsed.ticket.clientEmail || "").trim();
            parsed.notifyPartner = true;

            window.allTickets = (window.allTickets || []).map(function(tk) {
              return tk.id === parsed.ticket.id ? Object.assign({}, tk, {
                description: parsed.ticket.description,
                emailHistoryLogs: [],
                contestSubtype: cSub,
                vpoStatus: "WAITING_PARTNER",
                vpoPlates: parsed.ticket.vpoPlates,
                contestTransactionId: parsed.ticket.contestTransactionId,
                value: parsed.ticket.value || tk.value
              }) : tk;
            });
            if (typeof saveStoredTickets === "function") saveStoredTickets();
          } else if (parsed.ticket.solicitacao === "Cobrança fora da TAG") {
            var ftObs = (document.getElementById("v110ForaTagInternalObs")?.value || "").trim();
            var cleanFt = foraTagItems.map(function(it) {
              return { plate: normalizePlateCode(it.plate), link: String(it.link || "").trim() };
            }).filter(function(it) { return it.plate && it.link; });

            var ftDescParts = [];
            ftDescParts.push("[" + nowStampWithSeconds(new Date(now.getTime() + 2000)) + " - " + op + " • E-mail]: Solicitação de atribuição (Cobrança fora da TAG) enviada para " + displayPartnerLabel(parsed.ticket.terceiro || "MoveMais") + ".");
            if (String(parsed.ticket.clientEmail || "").trim()) {
              ftDescParts.push("[" + nowStampWithSeconds(new Date(now.getTime() + 1000)) + " - " + op + " • E-mail]: Confirmação de abertura (Cobrança fora da TAG) enviada ao cliente.");
            }
            if (ftObs) {
              ftDescParts.push("[" + nowStampWithSeconds(now) + " - " + op + " • Nota]: " + ftObs);
            }

            parsed.ticket.description = ftDescParts.join("\n\n");
            parsed.ticket.emailHistoryLogs = [];
            parsed.ticket.vpoStatus = "WAITING_PARTNER";
            parsed.ticket.vpoPlates = cleanFt.map(function(x) { return x.plate; }).join(", ");
            parsed.ticket.bitrixLink = cleanFt[0] ? cleanFt[0].link : "";
            parsed.ticket.foraTagJson = JSON.stringify(cleanFt);
            parsed.foraTagItems = cleanFt;
            parsed.notifyClient = !!String(parsed.ticket.clientEmail || "").trim();
            parsed.notifyPartner = true;

            window.allTickets = (window.allTickets || []).map(function(tk) {
              return tk.id === parsed.ticket.id ? Object.assign({}, tk, {
                description: parsed.ticket.description,
                emailHistoryLogs: [],
                vpoStatus: "WAITING_PARTNER",
                vpoPlates: parsed.ticket.vpoPlates,
                bitrixLink: parsed.ticket.bitrixLink,
                foraTagJson: parsed.ticket.foraTagJson
              }) : tk;
            });
            if (typeof saveStoredTickets === "function") saveStoredTickets();
          } else if (parsed.ticket.description && !/^\[/.test(parsed.ticket.description)) {
            parsed.ticket.description = "[" + nowStampWithSeconds(now) + " - " + op + " • Nota]: " + parsed.ticket.description.trim();
          }
          opts = Object.assign({}, opts, { body: JSON.stringify(parsed) });
        }
      }
    } catch (e) {}
    return origFetch.call(this, url, opts);
  };

  document.addEventListener("click", function() { setTimeout(syncContestAndForaTagWizardView, 20); });
  document.addEventListener("change", function() { setTimeout(syncContestAndForaTagWizardView, 20); });
  if (typeof window.renderAll === "function") window.renderAll();
})();