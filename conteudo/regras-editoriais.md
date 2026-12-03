# Regras Editoriais e Semânticas (SEO / GEO)

1. **Pergunta real como tema:** cada artigo e cada `<h2>` deve responder a uma dúvida real de busca do cliente, sem duplicar pautas já listadas em `conteudo/pautas.md`.
2. **Resposta direta na 1ª frase:** cada seção `<section>` começa respondendo diretamente à pergunta do `<h2>`, sem depender do parágrafo anterior, para facilitar a extração por Google e IAs Generativas (GEO).
3. **Fatos verificados:** usar exclusivamente números, prazos, endereços e regras documentados em `conteudo/fatos.md`.
4. **Estrutura HTML5 semântica obrigatória nos artigos (`/blog/<slug>/index.html`):**
   - `<nav aria-label="Caminho de navegação">` com `aria-current="page"` no item atual.
   - `<article>` delimitando o conteúdo principal do post e único `<h1>` na página.
   - `<time datetime="YYYY-MM-DD">` para publicação e atualização.
   - `<section>` + `<h2>` por bloco temático; tabelas com `<thead>` e `<th scope="col">`.
   - Bloco de Dúvidas Comuns (FAQ) com botões `aria-expanded` e painéis `hidden`, mantendo todas as respostas presentes no HTML inicial.
   - `<aside>` para sumário, links do cluster e CTA de simulação.
5. **Dados estruturados JSON-LD obrigatórios no `<head>`:**
   - `LocalBusiness` + `FinancialService`, `Organization`, `BreadcrumbList` (3 níveis), `Article` e `FAQPage` espelhando exatamente as perguntas e respostas presentes no HTML.
6. **Âncoras descritivas:** proibido usar "clique aqui", "saiba mais", "leia mais" ou "veja aqui".
7. **Validação:** rodar `npm run check:posts` e `npm run lint && npm run build` com 0 erros antes de enviar para o GitHub.
