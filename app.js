const $ = selector => document.querySelector(selector);
const wa = message => 'https://wa.me/'+restaurant.phone+'?text='+encodeURIComponent(message);
const link = (label,href) => Object.assign(document.createElement('a'),{textContent:label,href});
const localDay = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function options(el,values){values.forEach(value=>el.add(new Option(value,value)))}
options($('#types'),restaurant.visits);
options($('#guests'),[...Array.from({length:30},(_,i)=>String(i+1)),'31–50','51+']);
$('#guests').value='2';
$('#date').min=localDay();
$('#form').onsubmit=e=>{
 e.preventDefault();
 const form=e.currentTarget, data=new FormData(form);
 const when=new Date(data.get('Date')+'T'+data.get('Time (IST)')+':00+05:30');
 if(when<=new Date()){const input=form.elements['Time (IST)'];input.setCustomValidity('Please choose a future date and time in Sikkim.');input.reportValidity();input.setCustomValidity('');return;}
const lines = Array.from(data, ([key, value]) => {
    if ((key === 'Date' || key === 'Time (IST)') && !value?.trim()) {
        return null;
    }

    if (key === 'Date') {
        const date = new Date(value + 'T00:00:00');
        value = new Intl.DateTimeFormat('en-IN', {
            day: 'numeric',
            month: 'long',
            weekday: 'long'
        }).format(date);
    }

    if (key === 'Time (IST)') {
        const [hours, minutes] = value.split(':');
        const date = new Date();
        date.setHours(hours, minutes);

        value = date.toLocaleTimeString('en-IN', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }

    return key + ': ' + value;
}).filter(Boolean);
 location.assign(wa(['Hello Rasoi Republic, I’d like to enquire about a visit.','',...lines,'',' .Please confirm availability and share the details.'].join('\n')));
};
let current=0, timer, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const backgrounds=restaurant.slides.map((slide,i)=>{
 const panel=document.createElement('div');panel.className='slide';panel.style.backgroundImage='url(images/'+slide[3]+'.jpg)';$('.scene').append(panel);return panel;
});
function show(i){
 current=(i+backgrounds.length)%backgrounds.length;
 backgrounds.forEach((panel,n)=>panel.classList.toggle('active',current===n));
 const [first,last,caption]=restaurant.slides[current];
 $('h1 span').textContent=first;$('h1 em').textContent=last;$('#caption').textContent=caption;
 $('h1').classList.remove('enter');void $('h1').offsetWidth;$('h1').classList.add('enter');
 $('#counter').textContent='0'+(current+1)+' / 0'+backgrounds.length;
}
function clock(){clearInterval(timer);if(playing)timer=setInterval(()=>show(current+1),9000);$('#pause').textContent=playing?'Ⅱ':'▷';$('#pause').ariaLabel=playing?'Pause slideshow':'Play slideshow';}
$('#next').onclick=()=>{show(current+1);clock()};$('#prev').onclick=()=>{show(current-1);clock()};$('#pause').onclick=()=>{playing=!playing;clock()};show(0);clock();
$('.photo').style.backgroundImage='url(images/thali.jpg)';
function category(name){
 $('#items').replaceChildren();document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===name));
 restaurant.menu[name].forEach(([title,description])=>{
 const card=document.createElement('article');card.className='item enter';const heading=document.createElement('h3'),p=document.createElement('p');heading.textContent=title;p.textContent=description;
 const photo=restaurant.menuPhotos[title];
 if(photo){const img=new Image();img.src='images/'+photo+'.jpg';img.alt='';img.loading='lazy';card.append(img);}
 card.append(heading,p,link('Enquire on WhatsApp',wa('Hello Rasoi Republic, could you share the availability and price of '+title+'?')));$('#items').append(card);
 });
}
Object.keys(restaurant.menu).forEach(name=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>category(name);$('#tabs').append(b)});category('Kitchen');
restaurant.experiences.forEach(([icon,title,desc,type])=>{
 const el=document.createElement('article');el.className='experience';el.innerHTML='<i aria-hidden="true"></i><h3></h3><p></p>';el.querySelector('i').className='bi '+icon;el.querySelector('h3').textContent=title;el.querySelector('p').textContent=desc;
 const a=link('Plan a visit','#booking');a.ariaLabel='Plan a visit for '+title;a.onclick=()=>{$('#types').value=type};el.append(a);$('.experiences').append(el);
});
$('#signature').textContent=restaurant.owner+' · Owner';$('#address').textContent=restaurant.location;$('#map').src='https://maps.google.com/maps?q='+encodeURIComponent(restaurant.mapQuery)+'&z=14&output=embed';$('#directions').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(restaurant.mapQuery);$('#year').textContent=new Date().getFullYear();
