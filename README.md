# Central de Vídeos — Central Studio

App estático da produção (GitHub Pages), com agenda, projetos, entregas dos editores,
financeiro e publicações.

- **Painel do administrador:** https://arthurpanza123-beep.github.io/central-de-videos/
- **Área do editor (site separado):** https://arthurpanza123-beep.github.io/panza-entregas/
- **Modo teste do painel:** https://arthurpanza123-beep.github.io/central-de-videos/?demo=1
- **Repositório do painel:** https://github.com/arthurpanza123-beep/central-de-videos
- **Repositório do editor:** https://github.com/arthurpanza123-beep/panza-entregas

## Arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | Painel React (Babel no navegador) |
| `studio.css` | Tema do painel, cards, calendário e responsivo |
| `production-planning.js` | Equipe, perfis, projetos, acessos/PINs, metas |
| `videos.json` | Fallback local (a fonte real é a nuvem) |
| `backup/` | Cópias do JSON da nuvem antes/depois da compactação de 12/12/2026 |

## Duas áreas, uma nuvem

**Painel do administrador** (`/`): mostra todos os projetos, progresso 0–50–100%,
materiais por tarefa e o link para a área do editor. Não tem login de editor, filtro
“Todos”, “Ver histórico”, botões de conferir/ajustar nem o aviso dos 2 dias.

**Área do editor** (`panza-entregas`, site separado): feita para celular. O editor
entra com nome + PIN e vê somente as tarefas dele, com postagem prevista, data de
entrega, PDF da parte e áudio de referência. Ele clica **Entregue**; o painel do
administrador atualiza em até 15 s (ou ao voltar o foco) e a tarefa já entra como
**Concluída** no checklist do projeto. Ele pode **Cancelar entrega** enquanto achar
necessário. Não existe etapa de conferência do admin.

O site do editor não tem caminho para o painel. Se alguém remover o caminho da URL,
não cai na central. O painel continua público no GitHub Pages; para esconder de
verdade seria necessário um servidor com login.

### PINs iniciais

Em `production-planning.js` → `access` (nos dois repositórios):

- **Nando:** 1001
- **Duda:** 1002
- **IA:** 1006
- **Luiz:** 1004
- Arthur/admin não aparece no login do editor.

Trocar quando a equipe definir os definitivos.

### Materiais por tarefa

No painel, cada tarefa tem **+ Link do Drive**. Você escolhe PDF ou Áudio, cola o link
do Google Drive e o editor vê **Abrir PDF** / **Abrir áudio** — o botão vai direto para
o arquivo no Drive. Nada de PDF/áudio pesado dentro da nuvem do painel.

- Pode adicionar **quantos links quiser por tarefa**. O editor mostra todos, com o nome
  que você der (ex.: **Arthur**, **João**).
- Nos especiais F9 da IA, adicione **2 PDFs** (Arthur e João) e **2 áudios**
  (Arthur e João). O editor vê as abas Arthur/João na mesma tarefa.
- O arquivo fica no Drive; a Central guarda só o link.
- Os 9 PDFs antigos foram removidos da nuvem de propósito; o Arthur vai subir tudo novo
  pelo Drive.
- O Jota também usa **Colar link do Áudio/ZIP** com link do Google Drive.
- O “Roteiro geral” antigo continua no card do projeto, mas o fluxo dos editores é
  por tarefa, com link do Drive.

### Status e verde

- **Concluída:** o editor marcou entrega; card verde/neon e o item entra automaticamente
  no checklist do projeto (ex.: “Edição completa · Nando ✓”). Não há “Conferir” nem
  “Pedir ajuste”.
- O painel do admin é somente leitura nas entregas; as ações são do editor.
- Card do projeto: 50% = brilho verde suave; 100% = neon forte. A argola verde em volta
  da thumb avança a cada etapa concluída.
- No Quase Relevantes, **Áudio gravado + Vídeo editado + 3 thumbs** completam o card (5 etapas).
- No Jota, o “Marcar áudio gravado” foi removido; ficaram **Adicionar Áudio/Trocar Áudio**
  e **Adicionar ZIP/Trocar ZIP** por link.
- Sons: o editor ouve uma comemoração ao clicar **Entregue**, um som de cancelamento ao
  desfazer e uma vitória ao clicar **Vídeo Postado** no painel.

## Nuvem

`SYNC_API` em `index.html` e no site do editor. A nuvem guarda somente o **JSON do board**
(títulos, datas, status e links). O limite é ~12 MB por gravação; estado atual: ~5,37 MB.
Os arquivos (PDF, áudio, ZIP, vídeo) ficam no Google Drive; a Central guarda só o link.
Se o board chegar ao limite, remova materiais antigos ou links.

## Publicar alterações

O Pages publica a branch `main` de cada repositório. Fluxo usado:

```powershell
Copy-Item index.html,studio.css,production-planning.js <clone>\ -Force
cd <clone>
git add index.html studio.css production-planning.js
git commit -m "descrição"
git push origin main
```

Backup do estado anterior às entregas integradas:
branch `backup/pre-entregas-2026-12-12` (commit `a5f8e5a`).

## Observações

- O app externo `entregas-central-panza.niftycondor4.chatgpt.site` não é mais usado.
- O financeiro mensal fica no `localStorage` do navegador (chave
  `producao_videos_sonora_v11_finance_months`), recolhível como o estoque FALSO 9.
- Não publicar conteúdo: a publicação de vídeos continua manual.
