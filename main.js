// Static site. The visitor sends the request in their own email app.
for (const form of document.forms) {
  form.onsubmit = event => {
    event.preventDefault();
    const body = Array.from(new FormData(form), ([k,v]) => k+' — '+v).join('\n');
    const subject = form.closest('footer') ? 'Newsletter signup request' : 'Portfolio enquiry';
    location.href = 'mailto:sourabhsahu.ceo@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
}
const modal = document.querySelector('dialog');
document.querySelectorAll('.gallery img').forEach(image => {
  image.tabIndex = 0;
  image.setAttribute('role','button');
  image.onclick = () => {
    modal.querySelector('img').src = image.src;
    modal.querySelector('img').alt = image.alt;
    modal.showModal();
  };
  image.onkeydown = e => { if (e.key === 'Enter') image.click(); };
});
modal.onclick = () => modal.close();
const offline = location.protocol === 'file:';
const url = offline ? 'https://sourabhsahuceo.wixsite.com/myportfolio' : location.href;
for (const link of document.querySelectorAll('[data-share]')) link.href = link.dataset.share+encodeURIComponent(url);
const copy = document.querySelector('#copy');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(url); copy.textContent = 'Copied'; }
  catch { prompt('Copy link',url); }
};
