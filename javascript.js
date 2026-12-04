window.addEventListener('scroll', () => {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrollTop / docHeight) * 100 + '%';
});

function resize(elem, percent) {
	elem.style.fontSize = percent; }


	// Filtering - Homepage	
	filterSelection("all")
	function filterSelection(c) {
	  var x, i;
	  x = document.getElementsByClassName("columnf");
	  if (c == "all") c = "";
	  for (i = 0; i < x.length; i++) {
		w3RemoveClass(x[i], "show");
		if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
	  }
	}
	
	function w3AddClass(element, name) {
	  var i, arr1, arr2;
	  arr1 = element.className.split(" ");
	  arr2 = name.split(" ");
	  for (i = 0; i < arr2.length; i++) {
		if (arr1.indexOf(arr2[i]) == -1) {element.className += " " + arr2[i];}
	  }
	}
	
	function w3RemoveClass(element, name) {
	  var i, arr1, arr2;
	  arr1 = element.className.split(" ");
	  arr2 = name.split(" ");
	  for (i = 0; i < arr2.length; i++) {
		while (arr1.indexOf(arr2[i]) > -1) {
		  arr1.splice(arr1.indexOf(arr2[i]), 1);     
		}
	  }
	  element.className = arr1.join(" ");
	}

	/// Add active class to the current button (highlight it)
	var btnContainer = document.getElementById("myBtnContainer");
	if (btnContainer) {
		var btn = btnContainer.getElementsByClassName("btn");
		for (var i = 0; i < btn.length; i++) {
			btn[i].addEventListener("click", function(){
				var current = document.getElementsByClassName("active");
				current[0].className = current[0].className.replace(" active", "");
				this.className += " active";
			});
		}
	}



	// Tabs - case study
	function openCityC(evt, cityName) {
      var i, tabcontentC, tablinksC;
      tabcontentC = document.getElementsByClassName("tabcontentC");
      for (i = 0; i < tabcontentC.length; i++) {
        tabcontentC[i].style.display = "none";
      }
      tablinksC = document.getElementsByClassName("tablinksC");
      for (i = 0; i < tablinksC.length; i++) {
        tablinksC[i].className = tablinksC[i].className.replace(" active", "");
      }
      document.getElementById(cityName).style.display = "block";
      evt.currentTarget.className += " active";
    }


	// Video (document.getElementById('vid').play();) 
	var vid = document.getElementById('vid');
	if (vid) vid.play();



	// Sticky menu
	let timVine = document.getElementById("tim-vine");
	let navbar = document.getElementById("main-nav");

	if (navbar) {
		let navPos = navbar.getBoundingClientRect().top;

		window.addEventListener("scroll", e => {
			let scrollPos = window.scrollY;
			if (scrollPos > navPos) {
				navbar.classList.add('sticky');
				header.classList.add('navbarOffsetMargin');
			} else {
				navbar.classList.remove('sticky');
				header.classList.remove('navbarOffsetMargin');
			}
		});
}


	// When the user clicks on the button, scroll to the top of the document
	function topFunction() {
	document.body.scrollTop = 0;
	document.documentElement.scrollTop = 0;
  	}

	// hero headline
function initWordReveal() {
    const h1 = document.querySelector('.hero-headline');
    if (!h1) return;

    const sub = document.querySelector('.hero-sub-anim');
    const btns = document.querySelector('.hero-btns-anim');

    if (sub) sub.style.opacity = '0';
    if (btns) btns.style.opacity = '0';

    function wrapWords(node) {
        if (node.nodeType === 3) {
            const words = node.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            words.forEach(word => {
                if (word.trim()) {
                    const span = document.createElement('span');
                    span.className = 'word';
                    span.textContent = word;
                    frag.appendChild(span);
                } else {
                    frag.appendChild(document.createTextNode(word));
                }
            });
            node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1 && !node.classList.contains('hero-sub-anim') && !node.classList.contains('hero-btns-anim')) {
            Array.from(node.childNodes).forEach(wrapWords);
        }
    }

    Array.from(h1.childNodes).forEach(wrapWords);
    h1.classList.add('ready');

    const allWords = h1.querySelectorAll('.word');
    const mainWords = Array.from(allWords).filter(w => !w.closest('.hero-sub-anim'));

    mainWords.forEach((word, i) => {
        setTimeout(() => {
            word.style.opacity = '1';
            word.style.transform = 'translateY(0)';
        }, i * 55); // slightly slower stagger
    });

    const total = mainWords.length * 55;

    if (sub) {
        setTimeout(() => {
            sub.style.transition = 'opacity 1s ease, transform 1s ease';
            sub.style.transform = 'translateY(0)';
            sub.style.opacity = '1';
        }, total + 120);
    }

    if (btns) {
        setTimeout(() => {
            btns.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            btns.style.transform = 'translateY(0)';
            btns.style.opacity = '1';
        }, total + 350);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWordReveal);
} else {
    initWordReveal();
}
// audio player
function toggleAudio() {
    const audio = document.getElementById('audioPlayer');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    if (!audio) return;

    if (audio.paused) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_play', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_pause', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }

    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        document.getElementById('audioProgress').style.width = progress + '%';
        const mins = Math.floor(audio.currentTime / 60);
        const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
        document.getElementById('audioTime').textContent = mins + ':' + secs + ' / ' + durMins + ':' + durSecs;
    });

    audio.addEventListener('ended', () => {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_completed', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        document.getElementById('audioProgress').style.width = '0%';
        document.getElementById('audioTime').textContent = '0:00';
    });
}

// audio player - CPO page
function toggleAudioCpo() {
    const audio = document.getElementById('audioPlayerCpo');
    const playIcon = document.getElementById('playIconCpo');
    const pauseIcon = document.getElementById('pauseIconCpo');
    if (!audio) return;

    if (audio.paused) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_play', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_pause', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }

    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        document.getElementById('audioProgressCpo').style.width = progress + '%';
        const mins = Math.floor(audio.currentTime / 60);
        const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
        document.getElementById('audioTimeCpo').textContent = mins + ':' + secs + ' / ' + durMins + ':' + durSecs;
    });

    audio.addEventListener('ended', () => {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_completed', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        document.getElementById('audioProgressCpo').style.width = '0%';
        document.getElementById('audioTimeCpo').textContent = '0:00';
    });
}

// audio player - Invoice page
function toggleAudioInvoice() {
    const audio = document.getElementById('audioPlayerInvoice');
    const playIcon = document.getElementById('playIconInvoice');
    const pauseIcon = document.getElementById('pauseIconInvoice');
    if (!audio) return;

    if (audio.paused) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_play', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_pause', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }

    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        document.getElementById('audioProgressInvoice').style.width = progress + '%';
        const mins = Math.floor(audio.currentTime / 60);
        const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
        document.getElementById('audioTimeInvoice').textContent = mins + ':' + secs + ' / ' + durMins + ':' + durSecs;
    });

    audio.addEventListener('ended', () => {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'audio_completed', {
                'event_category': 'engagement',
                'event_label': 'homepage_audio_intro'
            });
        }
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        document.getElementById('audioProgressInvoice').style.width = '0%';
        document.getElementById('audioTimeInvoice').textContent = '0:00';
    });
}

// audio player - playback speed
const audioSpeeds = [0.5, 0.7, 1, 1.2, 1.5];
function cycleAudioSpeed() {
    const audio = document.getElementById('audioPlayer');
    const speedBtn = document.getElementById('audioSpeed');
    if (!audio || !speedBtn) return;

    let index = audioSpeeds.indexOf(audio.playbackRate);
    if (index === -1) index = audioSpeeds.indexOf(1);
    index = (index + 1) % audioSpeeds.length;

    audio.playbackRate = audioSpeeds[index];
    speedBtn.textContent = audioSpeeds[index] + 'x';
}

function cycleAudioSpeedCpo() {
    const audio = document.getElementById('audioPlayerCpo');
    const speedBtn = document.getElementById('audioSpeedCpo');
    if (!audio || !speedBtn) return;

    let index = audioSpeeds.indexOf(audio.playbackRate);
    if (index === -1) index = audioSpeeds.indexOf(1);
    index = (index + 1) % audioSpeeds.length;

    audio.playbackRate = audioSpeeds[index];
    speedBtn.textContent = audioSpeeds[index] + 'x';
}

function cycleAudioSpeedInvoice() {
    const audio = document.getElementById('audioPlayerInvoice');
    const speedBtn = document.getElementById('audioSpeedInvoice');
    if (!audio || !speedBtn) return;

    let index = audioSpeeds.indexOf(audio.playbackRate);
    if (index === -1) index = audioSpeeds.indexOf(1);
    index = (index + 1) % audioSpeeds.length;

    audio.playbackRate = audioSpeeds[index];
    speedBtn.textContent = audioSpeeds[index] + 'x';
}

// show audio duration on load
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audioPlayer');
    if (!audio) return;

    function showDuration() {
        if (isNaN(audio.duration) || audio.duration === 0) return;
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
        document.getElementById('audioTime').textContent = '0:00 / ' + durMins + ':' + durSecs;
    }

    if (audio.readyState >= 1) {
        showDuration();
    } else {
        audio.addEventListener('loadedmetadata', showDuration);
        audio.addEventListener('canplay', showDuration);
        audio.addEventListener('durationchange', showDuration);
    }
});

// scroll depth tracking
(function() {
    const marks = [25, 50, 75, 90];
    const reached = new Set();

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.round((scrollTop / docHeight) * 100);

        marks.forEach(mark => {
            if (scrollPercent >= mark && !reached.has(mark)) {
                reached.add(mark);
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'scroll_depth', {
                        'event_category': 'engagement',
                        'event_label': mark + '%'
                    });
                }
            }
        });
    });
})();

// card scroll reveal
const cards = document.querySelectorAll('.card-reveal');
if (cards.length) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cards.forEach(card => observer.observe(card));
}

// footer live location widget (Tel Aviv time + weather)
// javascript.js loads before the footer, so wait for the DOM before looking up #tlvTime.
(function(){
  function initLocationWidget(){
  var timeEl=document.getElementById('tlvTime'); if(!timeEl) return;
  // To relocate, change only three values: the city name (#locationWidget in each page's footer),
  // the timezone (here and in the url below) and the coordinates (in the url below).
  // Example for Berlin: Berlin, Europe/Berlin (Europe%2FBerlin in the url), latitude 52.52, longitude 13.405.
  var fmt=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Jerusalem'});
  function tick(){timeEl.textContent=fmt.format(new Date());}
  tick(); setInterval(tick,15000);
  var S='fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  var icons={
    clear:'<svg class="db w1 h1" viewBox="0 0 24 24" '+S+'><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    partly:'<svg class="db w1 h1" viewBox="0 0 24 24" '+S+'><path d="M8 3v1.5M2.5 8.5H4M3.9 4.4l1.1 1.1M12.1 4.4L11 5.5"/><path d="M5.6 11.2A3.5 3.5 0 1 1 11.4 7.7"/><path d="M9 20a3.5 3.5 0 0 1-.5-6.96A5 5 0 0 1 18 12.5a3.75 3.75 0 0 1 0 7.5z"/></svg>',
    cloud:'<svg class="db w1 h1" viewBox="0 0 24 24" '+S+'><path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.25 4.25 0 0 1 0 8.5z"/></svg>',
    rain:'<svg class="db w1 h1" viewBox="0 0 24 24" '+S+'><path d="M7 15a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 6.5a4.25 4.25 0 0 1 0 8.5z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
    snow:'<svg class="db w1 h1" viewBox="0 0 24 24" '+S+'><path d="M7 15a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 6.5a4.25 4.25 0 0 1 0 8.5z"/><path d="M8 18.5v.01M12 20v.01M16 18.5v.01M10 21.5v.01M14 21.5v.01" stroke-width="2.4"/></svg>'
  };
  function pick(c){
    if(c===0||c===1) return 'clear';
    if(c===2) return 'partly';
    if(c===3||c===45||c===48) return 'cloud';
    if((c>=71&&c<=77)||c===85||c===86) return 'snow';
    return 'rain'; /* drizzle, rain, showers, freezing rain, thunderstorm */
  }
  var url='https://api.open-meteo.com/v1/forecast?latitude=32.0853&longitude=34.7818&current=temperature_2m,weather_code&timezone=Asia%2FJerusalem';
  function show(d){
    document.getElementById('tlvIcon').innerHTML=icons[pick(d.weather_code)];
    document.getElementById('tlvTemp').textContent=Math.round(d.temperature_2m)+'°C';
    var w=document.getElementById('tlvWeather'); w.classList.remove('dn'); w.classList.add('flex');
  }
  try{ var c=JSON.parse(sessionStorage.getItem('tlvWx')||'null'); if(c&&Date.now()-c.t<900000){show(c.d);return;} }catch(e){}
  fetch(url).then(function(r){return r.json();}).then(function(j){
    show(j.current); try{sessionStorage.setItem('tlvWx',JSON.stringify({t:Date.now(),d:j.current}));}catch(e){}
  }).catch(function(){});
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initLocationWidget);}else{initLocationWidget();}
})();

// button delight: text roll on pill buttons, copy-to-clipboard feedback on "Copy email"
// Wrapped so init() and el() stay out of the global scope.
(function(){
function init(){
  var EMAIL='info@hadass-sternberg.com';
  var CHECK_SVG='<svg class="check db w1 h1 mr2" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8.5l3.7 3.7L13.5 4.5"/></svg>';
  function el(tag,cls){var n=document.createElement(tag);if(cls)n.className=cls;return n;}
  document.querySelectorAll('a.dim-a.br-pill.pv-2-5').forEach(function(a){
    if(a.classList.contains('btn-delight')) return;
    var label=a.textContent.trim(); if(!label) return;
    a.classList.add('btn-delight','relative','overflow-hidden');
    a.setAttribute('aria-label',label);
    var idle=el('span','btn-idle db'), roll=el('span','btn-roll db'), t=el('span','db');
    t.textContent=label; t.setAttribute('data-t',label);
    roll.appendChild(t); idle.appendChild(roll);
    a.textContent=''; a.appendChild(idle);
    if(!/^copy email$/i.test(label)) return;
    a.classList.add('btn-copy');
    var done=el('span','btn-done absolute absolute--fill flex items-center justify-center o-0'); done.setAttribute('aria-hidden','true'); done.innerHTML=CHECK_SVG; done.appendChild(document.createTextNode('Copied'));
    var live=el('span','clip'); live.setAttribute('role','status'); live.setAttribute('aria-live','polite');
    a.appendChild(done); a.appendChild(live);
    var timer;
    function reset(){a.classList.remove('is-copied','bg-green'); a.classList.add('bg-braun-orange'); live.textContent='';}
    function success(){
      a.classList.remove('is-copied'); void a.offsetWidth;
      a.classList.add('is-copied','bg-green'); a.classList.remove('bg-braun-orange');
      live.textContent='Email copied';
      clearTimeout(timer); timer=setTimeout(reset,2000);
    }
    a.addEventListener('click',function(e){
      e.preventDefault();
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(EMAIL).then(success,function(){window.location.href='mailto:'+EMAIL;});
      }else{window.location.href='mailto:'+EMAIL;}
    });
  });
  // text roll on the header nav links (name, Work, About; not the LinkedIn icon)
  document.querySelectorAll('header nav a.nav-hover').forEach(function(a){
    if(a.classList.contains('nav-roll-ready')) return;
    var label=a.textContent.replace(/\s+/g,' ').trim(); if(!label) return;
    a.classList.add('nav-roll-ready');
    a.setAttribute('aria-label',label);
    var roll=el('span','btn-roll db'), t=el('span','db');
    t.textContent=label; t.setAttribute('data-t',label);
    roll.appendChild(t); a.textContent=''; a.appendChild(roll);
  });
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();

// case study cursor pill: "View case study" follows the mouse over case study thumbnails (index, work)
(function(){
function init(){
  var thumbs=[].filter.call(document.querySelectorAll('a.dt[href^="/project-"]'),function(a){return a.querySelector('img');});
  if(!thumbs.length) return;
  if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var pill=document.createElement('div');
  pill.className='case-pill fixed top-0 left-0 z-max br-pill pv2 ph3 f6 fw4 lh-solid nowrap near-black bg-white-40 o-0';
  pill.setAttribute('aria-hidden','true');
  var inner=document.createElement('span'); inner.className='case-pill-in db'; inner.textContent='View case study';
  pill.appendChild(inner); document.body.appendChild(pill);
  var active=false;
  function place(e){pill.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0) translate(-50%,-50%)';}
  function hide(){active=false; pill.classList.remove('is-on','is-down');}
  thumbs.forEach(function(a){
    a.classList.add('case-thumb');
    a.addEventListener('pointerenter',function(e){ if(e.pointerType!=='mouse') return; active=true; place(e); pill.classList.add('is-on'); });
    a.addEventListener('pointermove',function(e){ if(e.pointerType!=='mouse') return; if(!active){active=true; pill.classList.add('is-on');} place(e); });
    a.addEventListener('pointerleave',hide);
    a.addEventListener('pointerdown',function(){ if(active) pill.classList.add('is-down'); });
    a.addEventListener('pointerup',function(){ pill.classList.remove('is-down'); });
  });
  window.addEventListener('scroll',function(){ if(active) hide(); },{passive:true});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();
