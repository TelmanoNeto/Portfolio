// Número do WhatsApp com DDI e DDD, só dígitos.
// Os links já saem do HTML com a mensagem padrão; aqui só personalizamos.
const WHATSAPP = '5583993850791';
const msgDireto = 'Olá, Telmano! Vim pelo seu site e quero conversar sobre um site para o meu negócio.';
const inputs = document.querySelectorAll('[data-site]');
function msgAnalise(valor) {
  const v = valor.trim();
  if (!v) return 'Olá, Telmano! Vim pelo seu site e quero uma análise gratuita para o meu negócio.';
  // Quem só tem Instagram digita @perfil ou cola o link do perfil
  if (v.startsWith('@') || /instagram\.com/i.test(v)) return 'Olá, Telmano! Quero uma análise gratuita do meu Instagram: ' + v + '.';
  return 'Olá, Telmano! Quero uma análise gratuita do site ' + v + '.';
}
function wa(texto) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto); }
function atualizar(site) {
  document.querySelectorAll('[data-wa="analise"]').forEach(a => a.href = wa(msgAnalise(site)));
  inputs.forEach(i => { if (i.value !== site) i.value = site; });
}
document.querySelectorAll('[data-wa="direto"]').forEach(a => a.href = wa(msgDireto));
inputs.forEach(i => {
  i.addEventListener('input', e => atualizar(e.target.value));
  // Enter no campo envia, como num formulário
  i.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const botao = i.closest('.ask') && i.closest('.ask').querySelector('[data-wa="analise"]');
    if (botao) botao.click();
  });
});
atualizar('');

// Celular: barra fixa de WhatsApp depois que o campo do hero sai da tela,
// escondida de novo quando a chamada final (que já tem o campo) aparece
const barra = document.querySelector('.wa-bar');
const campoHero = document.querySelector('.hero .ask');
const fim = document.querySelector('.end');
if (barra && campoHero && 'IntersectionObserver' in window) {
  let passouHero = false, chegouFim = false;
  const aplicar = () => barra.classList.toggle('on', passouHero && !chegouFim);
  new IntersectionObserver(([e]) => {
    passouHero = !e.isIntersecting && e.boundingClientRect.top < 0;
    aplicar();
  }).observe(campoHero);
  if (fim) new IntersectionObserver(([e]) => {
    chegouFim = e.isIntersecting || e.boundingClientRect.top < 0;
    aplicar();
  }).observe(fim);
}
