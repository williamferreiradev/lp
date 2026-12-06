export const buildSteps = [
  { file: 'Header.vue', label: 'Navegação', lines: ['<header class="site-header">', '  <Brand name="Data Impetus" />', '  <SiteNavigation />', '</header>'] },
  { file: 'Hero.vue', label: 'Abertura', lines: ['<section class="hero">', '  <h1>Construa com IA.</h1>', '  <Action href="#mentoria" />', '</section>'] },
  { file: 'Offers.vue', label: 'Ofertas', lines: ['<section class="offers">', '  <Offer name="Mentoria" />', '  <Offer name="Curso" />', '  <Offer name="Skills" />', '</section>'] },
].map(step => ({ ...step, code: step.lines.join('\n') }))

