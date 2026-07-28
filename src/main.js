import './style.css'; 
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Import
import { mammals, mammalsFact } from './constants';





// DOM Section

// Renders Mammals Info
const mammalsInfo = document.getElementById('mammals-info');

const renderMammalsInfo = mammals.map((info) => `
  <p class="font-inter mb-4">${info}</p>
`).join('');

mammalsInfo.innerHTML = renderMammalsInfo;

// Renders Mammals Facts
const mammalsFactHeader = document.getElementById('mammals-fact-header');

mammalsFactHeader.textContent = `${mammalsFact.length} Suprising Mammal Facts`;


const mammalsFactContainer = document.getElementById('mammals-fact');
const renderMammalsFacts = mammalsFact.map((facts) => `
  <li>
    <strong class="text-text-main">${facts.name}</strong> ${facts.content}
  </li>
`).join('');

mammalsFactContainer.innerHTML = renderMammalsFacts;

// ==================================
// GSAP Section
// ==================================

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
.fromTo(heroInfo.lines, {opacity: 0, yPercent: 100}, {opacity: 1, yPercent: 0, stagger: 0.05}, '<');

// Mammals Section
const mammalHeaderText = SplitText.create('#mammal-header-text', {type: 'words'});
const mammalSubText = SplitText.create('#mammal-subtext', {type: 'words'});
const mammalInfoText = SplitText.create('#mammals-info', {type: 'words'});
const mammalFactHeader = SplitText.create('#mammals-fact-header', {type: 'lines'});
const mammalFact = SplitText.create('#mammals-fact', {type: 'lines'});

const mammalTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#mammals',
    start: 'top 80%',
    end: 'bottom bottom',
    ease: 'power1.inOut',
  }
});

mammalTimeline.fromTo(mammalHeaderText.words, {opacity: 0, y: -10,}, {opacity: 1, y: 0, stagger: 0.2})
.fromTo(mammalSubText.words, {opacity: 0, y: -10}, {opacity: 1, y: 0, stagger: 0.2})
.fromTo(mammalInfoText.words, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
.fromTo(mammalFactHeader.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
.fromTo(mammalFact.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0, stagger:0.02});

const mammalImagesTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#mammal-images',
    start: 'center top',
    end: 'bottom bottom',
    ease: 'power1.inOut',
  }
});

mammalTimeline.fromTo('#m-images', {opacity: 0, xPercent: 200}, {opacity: 1, xPercent: 0, stagger: 0.2})

// Mammal videos
