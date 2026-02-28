# Guia de Integrações: Firebase, GitHub, Vercel, Brevo e Asaas

Este guia passo a passo foi criado para te ajudar a configurar e integrar as ferramentas essenciais para o funcionamento do seu aplicativo web imersivo para escritores e leitores.

Não se preocupe se você for leigo, siga cada etapa com calma.

---

## 1. Firebase (Banco de Dados e Autenticação)
O Firebase é onde guardaremos todas as informações: dados de usuários (leitores e escritores), livros, configurações, andamento das leituras, etc.

**Passo a Passo:**
1. **Acesse o Console:** Vá para [console.firebase.google.com](https://console.firebase.google.com/) e faça login com sua conta Google.
2. **Criar Projeto:** Clique em "Adicionar projeto". Dê um nome ao seu projeto (ex: `app-leitura-imersiva`).
3. **Google Analytics:** Você pode ativar o Google Analytics se quiser ver estatísticas no futuro, ou pode pular esta etapa e clicar em "Criar projeto".
4. **Adicionar App Web:** Na tela inicial do projeto (Visão Geral), clique no ícone do **Web** (parece um `</>`).
5. **Registrar App:** Dê um apelido (ex: `web-app`) e clique em "Registrar app".
6. **Pegar as Chaves:** O Firebase vai te mostrar um código (Firebase SDK snippet). Você precisa copiar as chaves que parecem com isso:
   ```javascript
   const firebaseConfig = {
     apiKey: "SUA_API_KEY",
     authDomain: "SEU_PROJETO.firebaseapp.com",
     projectId: "SEU_PROJETO",
     storageBucket: "SEU_PROJETO.appspot.com",
     messagingSenderId: "NUMERO",
     appId: "ID_DO_APP"
   };
   ```
7. **Guardar as Chaves:** Salve essas informações, pois elas precisarão ser colocadas no código do seu aplicativo (no arquivo `.env.local` que usaremos mais tarde).
8. **Ativar Firestore (Banco de Dados):**
   - No menu lateral esquerdo, vá em "Build" -> "Firestore Database".
   - Clique em "Criar banco de dados".
   - Escolha o local mais próximo de você (ex: `southamerica-east1` para Brasil) e inicie no **Modo de teste** por enquanto (depois precisaremos arrumar as regras de segurança).
9. **Ativar Authentication (Login):**
   - Vá em "Build" -> "Authentication".
   - Clique em "Vamos começar".
   - Na aba "Sign-in method", ative "E-mail/senha".
   - (Opcional) Você pode ativar o login pelo Google também.

---

## 2. GitHub (Onde o código fica salvo)
O GitHub é como um "Google Drive" para código. Ele guarda o histórico do seu aplicativo e permite que a Vercel coloque-o no ar.

**Passo a Passo:**
1. **Criar Conta:** Acesse [github.com](https://github.com/) e crie uma conta gratuita.
2. **Novo Repositório:** Clique no botão de `+` no canto superior direito e selecione "New repository".
3. **Configurar:**
   - Dê um nome (ex: `app-leitura-imersiva`).
   - Deixe como **Private** (Privado) para que ninguém copie seu código.
   - Clique em "Create repository".
4. **Como enviar o código (para o desenvolvedor):** Você ou o desenvolvedor que está criando o aplicativo usará comandos do Git (no terminal do computador) para enviar o código criado para este repositório. O processo básico envolve os comandos `git init`, `git add .`, `git commit -m "Meu primeiro commit"`, adicionar a URL do repositório remoto e por fim `git push`.

---

## 3. Vercel (Onde o site fica no ar)
A Vercel pega o código do GitHub e transforma num site acessível por qualquer pessoa pelo navegador.

**Passo a Passo:**
1. **Criar Conta:** Acesse [vercel.com](https://vercel.com/) e faça login usando a sua conta do **GitHub**. Isso já conecta as duas ferramentas.
2. **Adicionar Projeto:** Clique no botão "Add New..." e escolha "Project".
3. **Importar Repositório:** Você verá uma lista com os seus projetos do GitHub. Ache o `app-leitura-imersiva` e clique em "Import".
4. **Configurar o Projeto:**
   - Deixe o Framework Preset como "Next.js".
   - **Variáveis de Ambiente (Environment Variables):** Aqui é onde você cola aquelas chaves secretas do Firebase (e do Asaas/Brevo que veremos abaixo). Clique para expandir essa seção e adicione o Nome da variável (ex: `NEXT_PUBLIC_FIREBASE_API_KEY`) e o Valor (a chave copiada do Firebase).
5. **Deploy:** Clique no botão "Deploy". A Vercel vai começar a construir o seu site. Em poucos minutos, ele te dará um link provisório onde seu site já está rodando (algo como `seu-projeto.vercel.app`).

---

## 4. Brevo (Envio de E-mails)
Vamos usar a Brevo (antiga Sendinblue) para enviar e-mails de confirmação de conta, recuperação de senha, etc.

**Passo a Passo:**
1. **Criar Conta:** Acesse [brevo.com](https://www.brevo.com/pt/) e crie uma conta gratuita.
2. **Configurar Perfil:** Preencha as informações básicas da sua empresa.
3. **Pegar a Chave de API (SMTP/API):**
   - Clique no seu nome/perfil no canto superior direito e vá em "SMTP & API".
   - Na aba "API Keys", clique em "Generate a new API key".
   - Dê um nome (ex: `app-leitura`).
   - Copie a chave longa gerada. **Guarde-a com cuidado, ela só aparecerá uma vez.**
4. **Colocar na Vercel:** Você adicionará essa chave como uma variável de ambiente na Vercel (ex: nome `BREVO_API_KEY`, valor: a chave copiada).
5. **Autenticação de Domínio (Recomendado depois):** Quando você tiver um domínio próprio (ex: `seuapp.com.br`), você deve ir na seção "Remetentes e IPs" da Brevo e adicionar seu domínio para garantir que os e-mails não caiam na caixa de spam.

---

## 5. Asaas (Sistema de Pagamentos)
O Asaas será usado para cobrar a assinatura mensal dos leitores e gerenciar os pagamentos.

**Passo a Passo:**
1. **Criar Conta:** Acesse [asaas.com](https://www.asaas.com/) e crie a sua conta, informando seus dados e os da empresa (Iter Marketing Digital Ltda.). O Asaas precisará verificar seus documentos.
2. **Pegar a Chave de API:**
   - Acesse o painel do Asaas.
   - Vá no menu lateral, clique na "Engrenagem" (Configurações) ou procure por "Integrações" ou "API".
   - Clique para gerar uma **Chave de API (Access Token)**.
   - Copie esse Access Token (ele é longo e muito importante).
3. **Colocar na Vercel:** Assim como as outras, você adicionará essa chave como uma variável de ambiente na Vercel (ex: nome `ASAAS_API_KEY`, valor: o token copiado).
4. **Configurar Webhooks:** Para que o seu sistema saiba imediatamente que um pagamento foi aprovado ou falhou, você precisa configurar um Webhook.
   - Na mesma seção de Integrações/API do Asaas, vá em "Webhooks".
   - Crie um novo Webhook para **Cobranças**.
   - Coloque a URL do seu site (quando estiver pronto) apontando para a rota que criaremos no código (ex: `https://seu-site.vercel.app/api/webhooks/asaas`).
   - O Asaas vai te dar um "Token de Interceptação", que você também precisará colocar nas variáveis de ambiente da Vercel (ex: `ASAAS_WEBHOOK_SECRET`).

---

**Resumo das Variáveis de Ambiente Necessárias:**
Ao final do processo, a sua Vercel (e o arquivo `.env.local` na máquina de quem for programar) deve ter algo parecido com isso:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY="sua_api_key_aqui"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="seu_auth_domain_aqui"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="seu_project_id_aqui"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="seu_storage_bucket_aqui"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="seu_messaging_sender_id_aqui"
NEXT_PUBLIC_FIREBASE_APP_ID="seu_app_id_aqui"

# Brevo (E-mails)
BREVO_API_KEY="sua_chave_api_da_brevo_aqui"

# Asaas (Pagamentos)
ASAAS_API_KEY="seu_access_token_do_asaas_aqui"
ASAAS_WEBHOOK_SECRET="seu_token_de_webhook_do_asaas_aqui"
```

Com essas 5 ferramentas conectadas, o desenvolvedor pode escrever o código sabendo que a infraestrutura por trás do aplicativo já está configurada!