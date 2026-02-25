# Instruções de Instalação e Configuração

Este guia explica como configurar o script no Google Apps Script para monitorar seu e-mail e enviar mensagens automáticas de boas-vindas via WhatsApp usando a Evolution API.

## Pré-requisitos

1.  Uma conta Google com acesso ao Gmail.
2.  Um servidor da **Evolution API** configurado e funcionando.
3.  A URL da sua API (ex: `https://api.seudominio.com`).
4.  A Chave da API (API Key) e o Nome da Instância.

## Passo 1: Criar o Script no Google Apps Script

1.  Acesse [script.google.com](https://script.google.com/).
2.  Clique em **Novo projeto** (New Project).
3.  No editor de código, apague qualquer código existente (geralmente `function myFunction() {...}`).
4.  Copie todo o conteúdo do arquivo `main.js` fornecido e cole no editor.
5.  Dê um nome ao projeto (ex: "Monitor E-mail Atendente.AI").
6.  Clique no ícone de salvar (disquete) ou pressione `Ctrl + S`.

## Passo 2: Configurar as Variáveis

No início do código, localize a seção de configuração e substitua os valores pelos seus dados reais:

```javascript
const EVOLUTION_API_URL = 'https://api.seudominio.com'; // Sua URL
const EVOLUTION_API_KEY = 'YOUR_API_KEY'; // Sua Chave API
const INSTANCE_NAME = 'YOUR_INSTANCE_NAME'; // Nome da Instância no Evolution
```

Certifique-se também de que o assunto do e-mail está correto em `TARGET_SUBJECT`.

## Passo 3: Testar o Script

1.  Envie um e-mail para si mesmo com o assunto: **Novo trial criado na Atendente.AI**.
2.  No corpo do e-mail, coloque algo como:
    ```text
    Nome: Teste Usuário
    Telefone: 11999999999
    ```
3.  Volte ao editor do Apps Script.
4.  Na barra de ferramentas, certifique-se de que a função `monitorEmails` está selecionada.
5.  Clique em **Executar** (Run).
6.  A primeira vez que você executar, o Google pedirá permissões para acessar seu Gmail e fazer chamadas externas. Conceda as permissões.
7.  Verifique o **Registro de execução** (Execution Log) na parte inferior da tela. Ele deve mostrar "Found 1 new thread(s)" e "Processing lead...".

## Passo 4: Automatizar (Acionadores)

Para que o script rode automaticamente (por exemplo, a cada 5 minutos):

1.  No menu lateral esquerdo, clique no ícone de relógio (**Acionadores** / Triggers).
2.  Clique no botão azul **Adicionar acionador** (Add Trigger) no canto inferior direito.
3.  Configure da seguinte forma:
    *   **Escolha a função a ser executada**: `monitorEmails`
    *   **Escolha a implantação**: `Teste` (ou `Principal`/`Head`)
    *   **Selecione a origem do evento**: `Baseado no tempo` (Time-driven)
    *   **Selecione o tipo de acionador com base no tempo**: `Contador de minutos` (Minutes timer)
    *   **Selecione o intervalo de minutos**: `A cada 5 minutos` (Every 5 minutes) ou `A cada minuto`.
4.  Clique em **Salvar**.

Pronto! O script agora verificará seu e-mail automaticamente e enviará a mensagem de WhatsApp sempre que um novo trial for detectado.
