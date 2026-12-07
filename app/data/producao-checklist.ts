export const checklistSections = [
  {
    title: 'Memória',
    subtitle: 'O projeto lembra de si mesmo?',
    items: [
      'Tem um CLAUDE.md com as regras do projeto?',
      'O CLAUDE.md tem os comandos de build e teste?',
    ],
  },
  {
    title: 'Spec',
    subtitle: 'Antes de codar',
    items: [
      'Tem uma spec escrita do que vai ser construído — antes de codar?',
      'A spec diz o que o produto NÃO faz?',
    ],
  },
  {
    title: 'Arquitetura',
    subtitle: 'Código que dá para entender e evoluir',
    items: [
      'O código é dividido em módulos pequenos, não um arquivo gigante?',
      'Você sabe onde fica cada parte do projeto sem ter que procurar?',
    ],
  },
  {
    title: 'Contexto',
    subtitle: 'Decisões que continuam claras',
    items: [
      'Quando o contexto enche, você abre uma conversa nova na mesma pasta?',
      'As decisões (bibliotecas, padrões) estão documentadas — não só na cabeça da IA?',
    ],
  },
  {
    title: 'Testes e segurança',
    subtitle: 'Mudanças revisadas antes de seguir',
    items: [
      'Tem testes que rodam e passam?',
      'Você revisa o código antes de aceitar o que a IA fez?',
    ],
  },
  {
    title: 'Produção',
    subtitle: 'Pronto para receber mudanças',
    items: [
      'Produção é separada do ambiente de teste? (banco, variáveis, domínio)',
      'Dá para subir uma mudança sem medo de quebrar o que já estava pronto?',
    ],
  },
] as const
