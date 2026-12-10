'use strict';
// Static hosting has no email backend. Open a draft explicitly; never claim delivery.
(() => {
  const form=document.querySelector('.contact-form');
  if(!form)return;
  const status=form.querySelector('.contact-status');
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const fields=new FormData(form);
    const body=`Name: ${fields.get('name')||'(nicht angegeben)'}\nAntwortadresse: ${fields.get('email')}\n\n${fields.get('message')}`;
    location.href='mailto:party@marioobst.com?subject='+encodeURIComponent('Nachricht zu OBST.PARTY')+'&body='+encodeURIComponent(body);
    status.textContent='Deine E-Mail-App wird geöffnet. Bitte sende die vorbereitete Nachricht dort ab. Falls keine App eingerichtet ist, kannst Du Deinen Text kopieren und an party@marioobst.com schreiben.';
    status.focus({preventScroll:true});
  });
})();
