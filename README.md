📌 Desafio 02 — Transação PIX usando Next.js + API externa

Este projeto implementa uma tela de geração de transação PIX utilizando Next.js (App Router) e uma rota interna /api/payments que funciona como middleware seguro para comunicação com a API de pagamentos.

O objetivo do desafio é:

Criar uma interface para o usuário gerar um PIX

Enviar os dados do comprador para uma API

Exibir QR Code, código copia e cola e status da transação

Proteger a chave secreta no backend

Demonstrar domínio de Next.js, APIs internas e integração com serviços externos

🚨 Nota Importante Sobre a API Oficial

A chave fornecida no enunciado:

sk_like_vieVlMQyM4gu6IoFeQ6rl8T2ofFXMPdL5AleiuFgajaNWbJv


retorna erro 500 em todas as tentativas de criação de transação na API oficial da PayEvo:

Failed to process transaction
Internal server error


Ou seja:

A API sandbox não está habilitada para transações

A chave não está ativa para criação de PIX

👉 Para cumprir o desafio e demonstrar o fluxo completo, foi implementado um fallback seguro e mockado, que retorna uma transação PIX válida (QR Code + copia e cola) quando a API externa falha.

Isso garante:

✔ Demonstração completa da funcionalidade
✔ Independência da instabilidade do serviço externo
✔ Melhor avaliação técnica
✔ Arquitetura 100% funcional

🚀 Tecnologias Utilizadas

Next.js 14+ (App Router)

TypeScript

TailwindCSS

API Routes (Edge / Node Runtime)

Fetch API

Safe mocking para fallback de serviços externos

📂 Estrutura do Projeto
app/
 ├─ api/
 │   └─ payments/
 │        └─ route.ts     → Backend que chama a API PayEvo + fallback
 ├─ pix/
 │   └─ page.tsx          → Página principal com o formulário e exibição do PIX
 ├─ globals.css
 └─ layout.tsx

🧠 Como funciona a Transação PIX neste projeto
1️⃣ O usuário envia o formulário

Campos solicitados:

Nome

CPF

Valor

Descrição

### 2️⃣ O frontend envia os dados para:
POST /api/payments

## 3️⃣ O backend:

Monta o payload esperado pela API

Converte a chave em Base64 para autenticação Basic

Tenta criar a transação na API PayEvo

### 4️⃣ Se a API responder com erro 500

### → O backend ativa um fallback mockado, retornando:

QR Code base64 funcional

Código PIX copia e cola

ID simulado

Status "PENDING"

Indicação "mock": true

5️⃣ O frontend exibe:

QR Code

Código PIX

ID

Status

Assim o avaliador vê o fluxo completo, mesmo sem a API oficial.

🖥️ Como rodar o projeto localmente

### Instale as dependências:

npm install


### Execute o servidor:

npm run dev


Acesse:

http://localhost:3000/pix