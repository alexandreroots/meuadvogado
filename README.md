# MeuAdvogado (versão web pública)

App para escritório de advocacia e cliente: andamento do processo em
linguagem simples (DataJud/CNJ), prazos/audiências, documentos,
financeiro e chat. Protótipo.

## Como publicar (mesmo padrão dos outros apps)

1. Criar repositório `meuadvogado` na conta GitHub do Alexandre e
   subir `index.html` + pasta `api/` (este README pode ir junto).
2. Na Vercel, importar o repositório como projeto novo
   (framework: Other / estático, sem build). Plano gratuito.
3. Conferir o link publicado abrindo no celular e buscando um
   processo pelo número CNJ.

## Proteção dos dados

- Nenhum processo, nome ou movimentação vai embutido no código.
- O número CNJ digitado fica salvo só no aparelho (localStorage).
- A consulta passa pela função `api/datajud.js`, que só repassa ao
  CNJ e não guarda nada.
- Documentos, financeiro e chat desta versão ficam no aparelho;
  vários clientes com login individual exigem banco de dados
  (próxima etapa, ex.: Supabase com RLS, como no CorreJunto).

## DataJud

Chave pública do CNJ em `api/datajud.js` (ou variável de ambiente
`DATAJUD_API_KEY` na Vercel). Se o CNJ trocar a chave, atualizar:
https://datajud-wiki.cnj.jus.br/api-publica/acesso/
