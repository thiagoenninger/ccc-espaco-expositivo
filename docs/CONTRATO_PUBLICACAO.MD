# Contrato de publicação (Espaço Expositivo ⇄ Dashboard Administrativo)

O Dashboard Administrativo (repositório `ccc-espaco-expositivo-dashboard`) gera o conteúdo que este app exibe. Para os dois falarem exatamente a mesma língua, o Dashboard instala este repositório como dependência Git, numa versão marcada por tag:

```powershell
npm install "github:thiagoenninger/ccc-espaco-expositivo#v1.1.0"
```

e importa **somente** o que está em `exports` no `package.json`:

| Caminho importado                    | Arquivo                   | Uso no Dashboard                                                                    |
| ------------------------------------ | ------------------------- | ----------------------------------------------------------------------------------- |
| `espaco-expositivo/domain/normalize` | `src/domain/normalize.js` | Conferir, antes de publicar, que o conteúdo gerado é aceito por este app sem avisos |
| `espaco-expositivo/domain/defaults`  | `src/domain/defaults.js`  | Valores padrão (instituição, espaço, status, 90 s de inatividade)                   |

Os tokens visuais **não** são expostos: o Dashboard tem o seu próprio Design System, e alguns nomes de token coincidem com valores diferentes.

## Formato publicado

É o tipo `Exhibition` de `src/domain/types.js` (`schemaVersion: 1`). Campos obrigatórios e opcionais estão documentados ali.

## Regras de evolução

1. Na versão 1 do formato, **só mudanças aditivas**: campos novos opcionais, nunca renomear nem remover.
2. Toda mudança no contrato ganha uma nova tag (`v1.2.0`, …) e o Dashboard atualiza a dependência de propósito.
3. `src/domain/contract.test.js` garante que as entradas expostas existem e funcionam.
4. Os arquivos expostos importam outros arquivos **com a extensão** (`./defaults.js`), porque o Dashboard os executa também fora do Vite (testes com Node).
