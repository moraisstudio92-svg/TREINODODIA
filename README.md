# Forja Fitness

**Supere sua versão de ontem.** App de treino em casa ou na academia: treino do dia montado com o que você tem, registro de séries com cronômetro de descanso, controle de água e calorias estimadas pela foto da comida.

Feito por Morais Studio.

## Abrir e instalar
Site: https://moraisstudio92-svg.github.io/TREINODODIA/

- **Android (Chrome):** menu ⋮ → **Instalar app**.
- **iPhone (Safari):** compartilhar → **Adicionar à Tela de Início**.

## O que funciona (fase 1)
- Cadastro em 4 etapas: perfil, objetivo, rotina de treino (local, nível, tempo, dias, equipamentos, limitações) e alimentação/metas.
- Início: treino de hoje, calorias, água (+250 ml), treinos da semana, sequência e consistência semanal.
- Treino: exercícios com séries, cronômetro de descanso, concluir/desfazer e a semana completa.
- Comida: foto da refeição → itens com calorias aproximadas, editáveis antes de salvar; também dá para adicionar sem foto.
- Perfil: editar tudo, recomeçar o plano, copiar ou apagar os dados.

## Onde ficam os dados
- **Nesta versão (GitHub):** só no próprio aparelho (protótipo). Limpar o navegador apaga.
- **Versão aberta pelo Claude:** na conta do Claude de cada pessoa.

## Foto → calorias
- Pelo Claude: funciona direto.
- Pelo GitHub: precisa do servidor da pasta `worker/` (veja `worker/README.md`). Sem ele, a foto abre e você digita os itens.

## Arquivos
- `index.html` — o app
- `manifest.webmanifest`, `icons/` — instalação no celular
- `sw.js` — funciona sem internet e busca atualizações
- `worker/` — servidor opcional da análise de fotos

Este app é de bem-estar e não substitui avaliação médica, nutricional ou de profissional de educação física.
