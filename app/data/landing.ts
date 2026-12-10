const instagramHandle = 'william.ferreira.dev'
export const instagram = `https://www.instagram.com/${instagramHandle}/`
export const direct = `https://ig.me/m/${instagramHandle}`
export const networkingGroupUrl = 'https://chat.whatsapp.com/JOjrFHP3iudCpdd4FCW4Y2?s=cl&p=a&iam=2'

export const stats = [
  { value: '1.247', label: 'curtidas no reel mais curtido' },
  { value: '1.974', label: 'visualizações em 3h no /rewind' },
  { value: '99,5%', label: 'das views do /rewind vieram de não seguidores' },
]

export const pillars = [
  { label: 'Método', detail: 'Transforme um pedido grande em mudanças pequenas que você consegue revisar e testar.' },
  { label: 'Arquitetura', detail: 'Separe componentes, regras de negócio e acesso a dados. Defina o que cada parte pode alterar.' },
  { label: 'Processo', detail: 'Revise o diff, teste o fluxo afetado e use Git para recuperar um estado funcional.' },
]

export const syllabus = [
  'Dividir interfaces em componentes com responsabilidades claras.',
  'Organizar funcionalidades, regras de negócio e acesso a dados.',
  'Dar à IA contexto e escopo para cada mudança.',
  'Revisar alterações, testar e recuperar versões com Git.',
  'Preparar o projeto para produção com atenção a dados e segurança.',
]

export const resources = [
  {
    title: 'Comandos Secretos do Claude',
    intro: 'Dois comandos para lidar melhor com o contexto no Claude Code.',
    points: ['/btw — faça uma pergunta paralela durante o trabalho.', '/rewind — volte a um ponto anterior da sessão.'],
  },
  {
    title: 'Checklist de componentização',
    intro: 'Antes de pedir à IA para mudar seu projeto, passe por estes três pontos.',
    points: ['Indique o componente e o comportamento que deve mudar.', 'Declare quais estilos ou regras compartilhadas precisam ser preservados.', 'Confira o diff e rode o fluxo afetado antes de salvar a versão.'],
  },
  {
    title: 'Roteiro de IA para empresas',
    intro: 'Use quatro perguntas para delimitar uma automação.',
    points: ['O que a IA pode fazer?', 'O que fica fora da autonomia dela?', 'Quando ela chama uma pessoa?', 'Quem revisa o resultado?'],
  },
]

export const skills = [
  { name: 'Landing pages', title: 'Montagem de páginas', description: 'Organize a página em componentes e defina o que precisa ser conferido no navegador.', example: 'Separe o header, a hero e as ofertas. Teste os CTAs e a largura de celular.' },
  { name: 'Revisão', title: 'Revisão de alterações', description: 'Confira se a IA respeitou o escopo e identifique o que precisa ser testado.', example: 'Compare o diff com o pedido e liste as mudanças que afetaram estilos ou componentes compartilhados.' },
  { name: 'Automações', title: 'Desenho de fluxos', description: 'Mapeie gatilhos, etapas, falhas e a passagem para uma pessoa quando necessário.', example: 'Desenhe o fluxo do novo lead. Registre o que acontece se faltar um contato ou se o CRM falhar.' },
]

export const faqs = [
  { question: 'Como consulto a mentoria?', answer: 'Me chame no Instagram e conte o que você quer construir. Assim podemos conversar sobre o projeto e o formato de acompanhamento.' },
  { question: 'Onde consulto as skills disponíveis?', answer: 'Use o botão na seção de skills para me chamar no Instagram e contar qual tarefa você quer repetir com IA.' },
  { question: 'Para quem é o curso?', answer: 'Para quem já programa e usa IA para criar software. O foco é conseguir organizar e evoluir projetos com controle.' },
  { question: 'Componentização extrema serve só para sites?', answer: 'A ideia vale também para apps e sistemas internos. Você pode separar cadastro, permissões, acesso a dados e outras responsabilidades com limites claros.' },
  { question: 'Preciso usar Claude Code?', answer: 'Os exemplos partem do ambiente de trabalho do Will. A prática de delimitar tarefas e revisar mudanças também se aplica a ferramentas como Cursor e GPT.' },
  { question: 'Como fico sabendo sobre a próxima turma?', answer: 'Envie uma mensagem para o Will pelo Instagram com o nome do curso para consultar disponibilidade e condições.' },
]
