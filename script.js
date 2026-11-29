const menuButton=document.querySelector('.menu-toggle');
    const nav=document.querySelector('#nav-links');
    menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open)});
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation')}));
    document.querySelector('#year').textContent=new Date().getFullYear();
    document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const data=new FormData(form);const subject=encodeURIComponent(`Portfolio message from ${data.get('name')}`);const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);const draft=document.querySelector('#email-draft-link');draft.href=`mailto:narangridhima15@gmail.com?subject=${subject}&body=${body}`;const status=document.querySelector('#form-status');status.querySelector('span').textContent='Your message is ready. Review the draft in your email app, then press Send.';status.hidden=false;status.classList.add('show')});


