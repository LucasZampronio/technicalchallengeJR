# Diário de Bordo - Desafio Técnico (Mentoria Sênior)

## Progresso Atual

### 1. Setup da API (Node.js + TypeScript)
- **Status:** Concluído :white_check_mark:
- **Detalhes:**
    - Express instalado e configurado.
    - TypeScript configurado para usar ESM (Módulos ECMAScript).
    - Uso da ferramenta `tsx` para rodar o projeto sem necessidade de build manual em desenvolvimento.
    - Servidor rodando na porta `3333` (evitando conflito com Grafana na 3000).

### 2. Primeiro Endpoint (CRUD em Memória)
- **Status:** Concluído :white_check_mark:
- **Endpoints:**
    - `GET /products`: Retorna a lista de produtos.
    - `POST /products`: Adiciona um novo produto (validado o uso de JSON com aspas duplas).
- **Observação:** Atualmente os dados estão em um array na memória (`let products`).

### 3. Próximos Passos (Onde paramos)
- **Banco de Dados:** Iniciar a configuração do PostgreSQL via Docker.
- **Docker:** Criar o arquivo `docker-compose.yml` na raiz do projeto.
- **ORM:** Decidir entre Prisma, Drizzle ou TypeORM para persistência real dos dados.

---
*Nota: Este arquivo serve para registrar as decisões técnicas e o aprendizado durante o desenvolvimento.*
