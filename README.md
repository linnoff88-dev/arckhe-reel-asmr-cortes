ï»¿# reel-asmr-cortes ê¢â¬â FêÂ¡brica de reels ASMR

<div align="center">
  <img src="capa/logo.svg" alt="Arckhé AI" height="48" />
  <p><strong>Arckhé AI</strong></p>
</div>


[![Reels ASMR no automêÂ¡tico](guia/assets/banner.jpg)](https://inematds.github.io/reel-asmr-cortes/guia/)

**ê°Å¸â¡Â§ê°Å¸â¡Â· [PortuguêÂªs](README.md) êÂ· ê°Å¸â¡Âºê°Å¸â¡Â¸ [English](README.en.md) êÂ· ê°Å¸â¡Âªê°Å¸â¡Â¸ [EspaêÂ±ol](README.es.md)**

## O que êÂ©

Reels "satisfatêÂ³rios" (ASMR) seguram as pessoas na tela, mas produzir toda semana dêÂ¡ trabalho. Este kit faz um reel vertical de 36 segundos em que uma fruta em 3D êÂ© cortada **10, 100 e 1.000 vezes**, com o som de cada corte e trêÂªs potes no final. Tudo êÂ© desenhado por cêÂ³digo no seu computador: sem cêÂ¢mera, sem IA de vêÂ­deo e sem pagar por render. Uma lista de frutas vira uma sêÂ©rie; um agente (Claude Code ou Codex) faz 3 por semana, **vocêÂª assiste e aprova**, e um script posta no Instagram pela API oficial. Para usar: Node.js, ffmpeg e, se quiser o post automêÂ¡tico, uma conta profissional do Instagram.

## ê°Å¸ââ Guia de uso

Guia completo (landing + passo a passo): **https://inematds.github.io/reel-asmr-cortes/guia/**

ê°Å¸Å½Â¬ VêÂ­deo: https://www.youtube.com/watch?v=ILIh5bg7cEs

## ComeêÂ§ar

```bash
git clone https://github.com/inematds/reel-asmr-cortes.git
cd reel-asmr-cortes
node ferramentas/som.mjs
npx --yes hyperframes@0.9.37 check
npx --yes hyperframes@0.9.37 render . -o renders/reel.mp4 --fps 30
```

## O processo, do inêÂ­cio ao fim

| # | Passo | Comando | Quem |
|---|---|---|---|
| 1 | PêÂ´r objetos na lista | editar `objetos.csv` (status `pendente`) | ê°Å¸Â§Â  vocêÂª |
| 2 | Preparar o prêÂ³ximo reel | `node ferramentas/novo-reel.mjs` | ê°Å¸Â¤â agente (tarefa de segunda 9h) |
| 3 | Desenhar o objeto, se for novo | preencher `objeto.js` (`RECEITA.md`, passo 3) | ê°Å¸Â¤â agente |
| 4 | Fazer o reel | `bash ferramentas/fazer-reel.sh <objeto>` | ê¢Å¡â¢ê¯Â¸Â script |
| 5 | Assistir e aprovar | `node ferramentas/status.mjs <objeto> aprovado` | ê°Å¸Â§Â  vocêÂª |
| 6 | Postar 1 aprovado | `node ferramentas/postar-instagram.mjs` | ê°Å¸Â¤â agente (seg, qua e sex 18h) |

Detalhes: [`RECEITA.md`](RECEITA.md) (um reel novo) e [`SETUP.md`](SETUP.md) (app da Meta, link pêÂºblico, agendamento).

## O que tem aqui

| Arquivo | O que faz |
|---|---|
| `index.html`, `css/`, `js/mundo.js` | O reel: fruta em 3D cortada por um shader, contador, potes |
| `js/cortes.js` | A lista de cortes: contador, lêÂ¢minas e som leem este arquivo |
| `objeto.js` | O êÂºnico arquivo que muda por reel |
| `som/sintese.mjs`, `ferramentas/som.mjs` | Sons feitos em cêÂ³digo, um em cada corte, ê¢Ëâ15 LUFS |
| `objetos.csv`, `ferramentas/` | A sêÂ©rie: preparar, fazer, aprovar, postar |
| `agendar/` | Os dois prompts das tarefas agendadas |

## O que foi testado

Som, conferêÂªncia do HyperFrames, fotos paradas, sêÂ©rie (numa cêÂ³pia) e o modo ensaio do post. O post real na API da Meta e o render completo nêÂ£o foram rodados nesta versêÂ£o: faêÂ§a o passo 1 e o passo 6 com um reel e confira.

LicenêÂ§a MIT. Three.js (MIT) e fontes (OFL) com as licenêÂ§as nas pastas `lib/` e `fontes/`.

---

<div align="center">
  <img src="capa/logo.svg" alt="Arckhé AI" height="32" />
  <p><strong>Arckhé AI</strong></p>
</div>