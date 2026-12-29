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


// rotating word with underline: <span data-swap="trust,adopt,love">trust</span>
// Runs after the hero word reveal above, which wraps each word in its own span.
(function(){
function init(){
  var still=matchMedia('(prefers-reduced-motion:reduce)');
  document.querySelectorAll('[data-swap]').forEach(function(el){
    var words=el.getAttribute('data-swap').split(','), k=0;
    if(words.length<2) return;
    var host=el.querySelector('.word')||el, head=el.closest('h1,h2,p')||el, phrase=el.parentNode;
    var box=document.createElement('span'); box.className='swap';
    function fill(w){
      var win=document.createElement('span'), roll=document.createElement('span');
      win.className='swap-win'; roll.className='swap-roll'; roll.textContent=w;
      win.appendChild(roll); box.replaceChildren(win);
    }
    fill(words[0]); host.replaceChildren(box);
    // if the widest word would wrap, keep the phrase on its own line for every word, so lines never jump
    function place(){
      var prev=phrase.previousElementSibling; if(!prev) return;
      var p=document.createElement('span'), max=0;
      p.style.cssText='position:absolute;visibility:hidden;white-space:nowrap'; host.appendChild(p);
      words.forEach(function(w){p.textContent=w; max=Math.max(max,p.getBoundingClientRect().width);}); p.remove();
      phrase.style.display=''; host.style.minWidth=Math.ceil(max+1)+'px';
      var wraps=phrase.offsetTop-prev.offsetTop>10;
      host.style.minWidth=''; phrase.style.display=wraps?'block':'';
    }
    place(); window.addEventListener('resize',place);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(place);
    setInterval(function(){
      if(still.matches||document.hidden||head.matches(':hover')) return;
      k=(k+1)%words.length;
      var roll=box.querySelector('.swap-roll'), next=document.createElement('span');
      next.className='swap-next'; next.textContent=words[k]; roll.appendChild(next);
      box.style.width=box.getBoundingClientRect().width+'px'; void box.offsetWidth;
      box.style.width=next.getBoundingClientRect().width+'px'; roll.classList.add('go');
      setTimeout(function(){fill(words[k]); box.style.width='';},770);
    },5500);
  });
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();
