# Repugnância — fichas de RPG

Aplicação web em React + Vite, com autenticação e banco de dados opcionais via Supabase.

## 1. Requisitos
- Node.js LTS instalado: https://nodejs.org/
- VS Code (opcional, recomendado): https://code.visualstudio.com/

## 2. Rodar no computador
1. Extraia o ZIP.
2. Abra a pasta extraída no VS Code.
3. Abra Terminal > New Terminal.
4. Execute `npm install`.
5. Execute `npm run dev`.
6. Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

Sem configurar Supabase, o site abre em modo local de demonstração. O cadastro/login é local e as fichas ficam somente no navegador/computador usado. Não use esse modo para contas reais ou dados privados.

## 3. Ativar login real e salvar fichas na nuvem
1. Crie um projeto em https://supabase.com.
2. No painel do Supabase, abra SQL Editor, cole o conteúdo de `supabase.sql` e execute.
3. Em Storage, crie um bucket chamado `portraits`. Para uso público das imagens, configure o bucket como Public. Configure políticas de upload/remoção para que cada pessoa só possa gravar na pasta cujo nome é seu UID. Não deixe permissões de escrita abertas para todos.
4. Em Project Settings > API, copie Project URL e a chave `anon`/publishable.
5. Na raiz do projeto, copie `.env.example` para `.env.local`.
6. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os valores do seu projeto.
7. Pare e reinicie o servidor (`Ctrl+C`, depois `npm run dev`).
8. No Supabase Authentication, configure os provedores e a confirmação de e-mail conforme preferir.

A chave anon/publicável pode ficar no frontend quando as políticas RLS estiverem corretamente ativas. Nunca coloque a `service_role` no site.

## 4. Publicar na internet (Vercel)
1. Crie uma conta em https://github.com e um repositório novo.
2. Envie os arquivos desta pasta para o repositório (não envie `.env.local`).
3. Entre em https://vercel.com, conecte o GitHub e importe o repositório.
4. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Em Environment Variables na Vercel, cadastre `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
6. Clique em Deploy. A Vercel fornecerá um endereço público.
7. No Supabase, Authentication > URL Configuration, adicione o endereço da Vercel em Site URL e Redirect URLs.

## 5. O que já está incluído
- Cadastro/login (Supabase) e modo local de demonstração.
- Lista de fichas por conta, criação, edição e exclusão.
- Retrato do personagem.
- Cinco atributos: Força, Agilidade, Vigor, Carisma e Intelecto.
- Determinação separada dos atributos.
- HP, Sanidade, PE, PM, fome, sede, temperatura, DF, RD, deslocamento, limite de PE/turno e resistências personalizadas.
- Perícias do sistema, com Destreinado/Treinado/Veterano/Expert e bônus manual.
- Habilidades, rituais, inventário, dinheiro, peso/espaço e lore/anotações.
- Layout responsivo para computador e celular.

## Segurança
Teste as políticas de acesso, o armazenamento e as permissões de campanha antes da publicação. Mantenha backups dos dados.
