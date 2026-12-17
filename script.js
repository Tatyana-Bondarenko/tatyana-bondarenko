
const MAX_PROFILE_LINK = "";
const VK_ME = "https://vk.me/public211062187";

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('nav');
  if (burger) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      nav.classList.toggle('open');
    });
  }
  // закрыть меню по тапу на пункт
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); nav.classList.remove('open');
  }));

  const form = document.getElementById('requestForm');
  const panel = document.getElementById('requestPanel');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const n = form.querySelector('#f-name').value.trim();
      const c = form.querySelector('#f-contact').value.trim();
      const m = form.querySelector('#f-message').value.trim();
      if (!n || !c) { alert('Пожалуйста, укажите имя и телефон или другой способ связи.'); return; }
      const text = `Здравствуйте! Меня зовут ${n}.\nСвязь со мной: ${c}` + (m ? `\nЗапрос: ${m}` : '') + '\n\nЗаявка с сайта Татьяны Бондаренко';
      panel.querySelector('#panelText').value = text;
      const maxBtn = panel.querySelector('#btnMax');
      if (MAX_PROFILE_LINK) {
        maxBtn.style.display = 'block';
        maxBtn.onclick = () => { window.open(MAX_PROFILE_LINK, '_blank'); closePanel(panel); };
      }
      panel.classList.add('show');
      panel.dataset.text = text;
      copyText(text);
    });
  }
  panel && panel.addEventListener('click', e => { if (e.target === panel) panel.classList.remove('show'); });
});

function copyText(t) {
  if (navigator.clipboard) navigator.clipboard.writeText(t).catch(()=>{});
}
function openVK(panel) {
  window.open(VK_ME, '_blank');
  panel.classList.remove('show');
}
function closePanel(panel) { panel.classList.remove('show'); }
