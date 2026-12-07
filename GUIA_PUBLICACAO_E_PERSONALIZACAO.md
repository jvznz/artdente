# Site Institucional ArtDente — Guia de Personalização e Publicação

Este projeto é o site institucional da **ArtDente — Clínica Odontológica**, totalmente separado do sistema interno de prontuários (`01 - Servidor e Codigo Fonte`) para manter a segurança clínica e a hospedagem com custo **R$ 0/mês**.

---

## 1. Como editar textos, equipe, horários e fotos

Todas as informações principais estão concentradas em um único arquivo:
- `src/data/clinicData.ts`

### Como adicionar fotos reais das dentistas e da clínica
1. Coloque as fotos na pasta `public/images/` (ex.: `dra-juliany.jpg`, `dra-vitoria.jpg`).
2. Em `src/data/clinicData.ts`, no array `TEAM`, adicione o campo `photo`:
   ```ts
   photo: '/images/dra-juliany.jpg',
   ```
3. Para trocar a foto principal da fachada/recepção no topo do site, substitua o arquivo `public/images/clinic-interior.jpg`.

---

## 2. Como registrar o domínio `artdente.com.br` (~R$ 40/ano)

1. Acesse **[https://registro.br](https://registro.br)** e pesquise `artdente.com.br`.
2. Crie uma conta usando o **CNPJ da clínica** (`68.774.623/0001-55`) ou seu CPF.
3. Conclua o pagamento anual (~R$ 40/ano no PIX ou boleto).

---

## 3. Como colocar online de graça (Vercel ou Cloudflare Pages)

### Caminho mais rápido (Vercel — ~5 minutos)
1. Suba a pasta `03 - Site Institucional` para um repositório gratuito no **[GitHub](https://github.com)**.
2. Crie uma conta gratuita na **[Vercel](https://vercel.com)** usando o GitHub.
3. Clique em **Add New → Project**, selecione o repositório e clique em **Deploy** (a Vercel detecta Vite automaticamente).
4. Em **Settings → Domains**, adicione `artdente.com.br` e `www.artdente.com.br`.
5. A Vercel vai mostrar 2 registros DNS (um registro `A` e um `CNAME`).
6. No painel do **Registro.br**, abra o domínio `artdente.com.br` → **DNS** → **Editar Zona** e cole esses 2 registros.
7. Em poucos minutos, o site abrirá automaticamente em **https://artdente.com.br** com cadeado SSL gratuito!

### Alternativa (Cloudflare Pages — também gratuito)
- Também suporta arrastar e soltar a pasta `dist/` gerada por `npm run build` ou conectar via GitHub, com SSL e CDN global grátis.

---

## 4. Comandos locais

```bash
# Rodar localmente para visualizar alterações
npm run dev

# Gerar versão final otimizada para publicação (pasta dist/)
npm run build
```
