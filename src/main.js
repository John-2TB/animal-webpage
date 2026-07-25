import './style.css'; 
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);


// Nav section
const navTween = gsap.timeline({
  scrollTrigger: {
    trigger: 'nav',
    start: 'bottom top'
  }
});

navTween.fromTo('nav', {background: 'transparent'}, {
  background: '#00000050',
  backdropFilter: 'blur(10px)',
  duration: 1,
  ease: 'power1.inOut',
});

// Hero section
const heroText = SplitText.create('#hero-text', {type: 'words'})
const heroSubtext = SplitText.create('#hero-subtext', {type: 'words'})
const heroInfo = SplitText.create('#hero-info', {type: 'lines'})

const heroTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#hero',
    start: 'top center',
    end: 'bottom bottom',
    ease: 'power1.inOut',
    duration: 1.5
  }
});

heroTimeline.fromTo(heroText.words, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0, stagger: 0.2})
.fromTo(heroSubtext.words, {opacity: 0, yPercent: 100}, {opacity: 1, yPercent: 0, stagger: 0.05})
.fromTo('#hero-image', {xPercent: -5, opacity: 0, yPercent: 10}, {xPercent: 0, opacity:1, yPercent: 0, duration: 1})
.fromTo(heroInfo.lines, {opacity: 0, yPercent: 100}, {opacity: 1, yPercent: 0, stagger: 0.05})