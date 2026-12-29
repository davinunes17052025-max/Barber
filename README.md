# Tiga Barber: site institucional

Site da Tiga Barber (Fragata, Pelotas – RS) feito com React 19, Vite e Tailwind CSS 4.

Endereço configurado: **https://tiga-barber.vercel.app** (troque se a Vercel atribuir outro, ou ao usar domínio próprio; veja "Domínio próprio").

## Como rodar no computador

1. Instale o Node.js 18.18 ou superior.
2. Dentro da pasta do projeto: `npm install`
3. Ambiente de desenvolvimento: `npm run dev` e abra http://localhost:5173
4. Versão final de produção: `npm run build` (os arquivos ficam em `dist/`).

## O que editar

Quase tudo fica em **`src/config/site.js`**:

- WhatsApp e mensagem automática de agendamento
- Endereço e link das avaliações no Google
- Horários de funcionamento (formato `HH:MM`; vazio mostra "a definir")
- Serviços e valores (campo `price`; vazio mostra "Consulte valores")
- Redes sociais (campo vazio oculta o ícone)
- Itens da galeria

Títulos, descrições e dados estruturados de busca ficam em `index.html`.

## Trocar as fotos

Coloque as fotos reais em `public/images/`:

- `hero.jpg`: foto de destaque da primeira tela (recomendado 1920×1080 ou maior)
- `sobre.jpg`: foto do ambiente para a seção "Sobre" (vertical, cerca de 1000×1250)
- `galeria/`: cortes, acabamentos, barbas e ambiente, com os nomes listados em `site.js`
  (`cortes-01.jpg`, `acabamentos-01.jpg`, `barbas-01.jpg`, `ambiente-01.jpg` etc.)

Enquanto um arquivo não existir, o site mostra um painel da marca no lugar da foto.

## Publicar na Vercel

1. Crie uma conta em https://vercel.com (pode entrar com a conta do GitHub).
2. Suba o projeto para um repositório no GitHub:
   - crie um repositório vazio (ex.: `tiga-barber`) em https://github.com/new
   - no terminal, dentro da pasta do projeto, rode:
     ```
     git remote add origin https://github.com/SEU-USUARIO/tiga-barber.git
     git push -u origin main
     ```
3. Na Vercel: **Add New… → Project**, escolha o repositório `tiga-barber` e clique em **Deploy**.
   A Vercel reconhece o Vite sozinha. O arquivo `vercel.json` já define o comando de build (`npm run build`) e a pasta de saída (`dist`).
4. Ao terminar, a Vercel mostra o endereço público (`https://…vercel.app`), com HTTPS ativado automaticamente.
5. A partir daí, cada `git push` na branch `main` publica a nova versão sozinho.

Alternativa sem GitHub: instale a CLI com `npm i -g vercel`, rode `vercel login` e depois `vercel --prod` dentro da pasta do projeto.

## Domínio próprio

1. Registre o domínio (por exemplo, `tigabarber.com.br` no Registro.br ou em outro provedor).
2. Na Vercel: abra o projeto → **Settings → Domains** → **Add** e digite o domínio.
3. No painel onde o domínio foi registrado, crie os registros DNS que a própria tela da Vercel indicar (normalmente um registro A para o domínio principal e um CNAME para `www`).
4. Quando a Vercel mostrar o domínio como válido, troque o endereço em:
   - `src/config/site.js` (campo `url`)
   - `index.html` (`canonical`, `hreflang`, `og:url`, `og:image`, `twitter:image` e o JSON-LD)
   - `public/robots.txt` e `public/sitemap.xml`

   Dica: no VS Code, use Ctrl+Shift+H (Buscar e substituir em todos os arquivos) e troque `https://tiga-barber.vercel.app` pelo novo endereço. Depois faça `git commit` e `git push`.

## Google: Search Console

O Search Console é a ferramenta do Google que confirma que o site é seu e pede a indexação.

1. Acesse https://search.google.com/search-console com a conta Google da barbearia.
2. **Adicionar propriedade**:
   - Se tiver domínio próprio, escolha **Domínio** e verifique com um registro DNS TXT (copie o valor que o Google mostrar e crie no painel do domínio).
   - Se usar só o endereço da Vercel, escolha **Prefixo do URL** e cole `https://tiga-barber.vercel.app`. Para verificar, escolha **Tag HTML**: copie a meta tag `google-site-verification` para o bloco de comentário em `index.html`, faça commit e push, e clique em **Verificar**.
3. Depois de verificado, abra **Sitemaps** no menu da esquerda, digite `sitemap.xml` e clique em **Enviar**.
4. Em **Inspeção de URL**, cole o endereço do site e clique em **Solicitar indexação**.

O Google pode levar de alguns dias a algumas semanas para mostrar o site nas pesquisas. Não há garantia de posição: a aparência nas pesquisas depende de conteúdo, avaliações e do perfil da empresa no Google.

## Google: Perfil da Empresa (o mais importante para buscas locais)

Buscas como "barbearia em Pelotas" e "Tiga Barber Pelotas" mostram o mapa e a ficha do negócio, que vêm do **Perfil da Empresa no Google** (business.google.com). O site ajuda, mas essa ficha é o que mais aparece.

- Confirme que o perfil "Barbearia Tiga Barber" é da barbearia (reivindicação e verificação, normalmente por cartão postal ou telefone).
- Preencha o campo **Site** com o endereço publicado.
- Confira nome, endereço, telefone e horários, iguais aos do site.
- Adicione fotos reais e categoria "Barbearia".
- Peça aos clientes que deixem avaliações.

## Antes de publicar

- [ ] Trocar `googleReviewsUrl` em `site.js` pelo link direto do perfil no Google
- [ ] Preencher horários de funcionamento em `site.js`
- [ ] Preencher valores dos serviços (opcional)
- [ ] Trocar as fotos provisórias pelas reais
- [ ] Preencher Instagram/Facebook, se houver
- [ ] Revisar os textos com o responsável pela barbearia

## SEO local

O título, a descrição, o JSON-LD do tipo BarberShop (com endereço, serviços e mapa), o sitemap, o robots.txt e os textos da página trazem "Barbearia em Pelotas", "Fragata" e "Tiga Barber".
