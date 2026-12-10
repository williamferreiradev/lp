export const installCommand = '/plugin install superpowers@claude-plugins-official'
export const repositoryUrl = 'https://github.com/obra/superpowers'

export const superpowersSkills = [
  { name: 'brainstorming', description: 'Antes de codar, o Claude para e pergunta o que tu quer construir, faz perguntas e valida a ideia. Acaba o "fez tudo errado porque entendeu errado".' },
  { name: 'writing-plans', description: 'Transforma a ideia aprovada num plano de tarefas pequenas, na ordem certa. Tu aprova o plano antes dele tocar no código.' },
  { name: 'test-driven-development', description: 'Escreve o teste antes do código (vermelho, verde, refatora). O código nasce testado.' },
  { name: 'subagent-driven-development', description: 'Divide o trabalho entre sub-agentes em paralelo: um implementa, outro testa, outro revisa.' },
  { name: 'requesting-code-review', description: 'Antes de entregar, revisa o próprio código contra o plano e os testes. Menos bug em produção.' },
]
