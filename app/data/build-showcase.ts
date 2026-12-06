export const buildSteps = [
  { file: 'Header.vue', label: 'Navegação', lines: ['<header class="site-header">', '  <Brand name="Data Impetus" />', '  <SiteNavigation />', '</header>'] },
  { file: 'Hero.vue', label: 'Abertura', lines: ['<section class="hero">', '  <h1>Seu negócio com IA.</h1>', '</section>'] },
  { file: 'LeadForm.vue', label: 'Formulário comercial', lines: ['<form @submit.prevent="simulate">', '  <input readonly />', '  <button>Simular novo lead</button>', '</form>'] },
].map(step => ({ ...step, code: step.lines.join('\n') }))

