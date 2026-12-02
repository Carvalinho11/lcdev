# Portfólio — Lucas Carvalho (versão HUD)

Site estático (HTML + CSS + JS puro), sem build.

```
index.html          página
css/style.css       estilos e animações
js/main.js          abas do Arsenal, ticker e conquistas (dados no topo do arquivo)
assets/img/         foto e logos
server.js           servidor local sem dependências
```

## Rodar localmente

```bash
npm start
# http://localhost:5173  (outra porta: PORT=8080 npm start)
```

## Publicar na VPS (mesma do vertexpds, site separado)

O portfólio roda como um site Nginx próprio, só com arquivos estáticos.
Não passa pelo Laravel nem altera a configuração do vertexpds.

1. **DNS:** crie um registro `A` para `lc.vertexpds.com.br` apontando para o IP da VPS.
   Se já existe um curinga `*.vertexpds.com.br`, esse passo não é necessário.
2. **Na VPS:**
   ```bash
   cd /var/www
   git clone https://github.com/<usuario>/lcdev.git
   cd lcdev
   sudo bash deploy/setup.sh lc.vertexpds.com.br seu@email.com
   ```
3. **Atualizar depois:** faça `git push` daqui e rode `bash deploy/update.sh` na VPS.

Antes, confira que nenhuma empresa do vertexpds usa o slug `lc`: o site novo tem prioridade sobre o subdomínio dela.

## Editar conteúdo

- Textos das seções: direto no `index.html`.
- Itens do Arsenal, palavras do ticker e conquistas: arrays no topo de `js/main.js`.
- A intro "LC" aparece só na primeira visita de cada sessão do navegador.
