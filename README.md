# Data Impetus

Landing page em Nuxt 4 para o curso Do Prompt à Produção.

## Rodar no Windows

    npm.cmd install
    npm.cmd run dev

## Gerar uma versão estática

    npm.cmd run generate

A saída fica em `.output/public`.

## Estrutura

- `app/pages/index.vue` compõe a landing page.
- `app/components/site/Header.vue` reúne a navegação e a Hero.
- `app/components/landing/` contém as seções e partes da demonstração.
- `app/components/ui/` reúne botões e títulos reutilizados.
- `app/data/landing.ts` centraliza listas e links.
- `app/assets/css/base.css` define paleta, tipografia e estilos de base. Os estilos de cada componente ficam em seu próprio arquivo.

A página usa contato pelo Instagram enquanto a oferta está sendo definida. Os materiais gratuitos são referências abertas na própria página. Atualize os links quando houver checkout, lista de espera ou integração de captura.

