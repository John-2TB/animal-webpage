import './style.css'; 
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Import
import { mammals, mammalsFact } from './constants';

// GSAP Nav section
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




function renderSection(sectionId, classTextData, classFactData) {

  const section = document.querySelector(sectionId);
  if (!section) return;

  // xxxxxxxxxxxxxxxxxxxxxxxx
  // DOM Section
  // xxxxxxxxxxxxxxxxxxxxxxxx

  const classInfo = document.querySelector('.class-info');
  const classFactHeader = document.querySelector('.class-fact-header');
  const classFactContainer = document.querySelector('.class-fact');


  // Renders Class Info
  if (classInfo) {
    classInfo.innerHTML = classTextData.map((info) => `
    <p class="font-inter mb-4">${info}</p>
  `).join('');
  };


  // Renders Class Fact Header
  if (classFactHeader) {
    classFactHeader.textContent = `${classFactData.length} Suprising Mammal Facts`;
  };

  // Renders Class Fact
  if (classFactContainer) {
    classFactContainer.innerHTML = classFactData.map((facts) => `
    <li>
      <strong class="text-text-main">${facts.name}</strong> ${facts.content}
    </li>
  `).join('');
  };




  // ==================================
  // GSAP Section
  // ==================================

  const classHeaderText = section.querySelector('.class-header-text');
  const classSubText = section.querySelector('.class-subtext');
  const classImages = section.querySelector('.class-images');
    
  const classHeaderTextSplit = SplitText.create(classHeaderText, {type: 'words'});
  const classSubTextSplit = SplitText.create(classSubText, {type: 'words'});
  const classInfoSplit = SplitText.create(classInfo, {type: 'words'});
  const classFactHeaderSplit = SplitText.create(classFactHeader, {type: 'lines'});
  const classFactContainerSplit = SplitText.create(classFactContainer, {type: 'lines'});

  const classTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      end: 'bottom bottom',
      ease: 'power1.inOut',
    }
  });

  classTimeline.fromTo(classHeaderText.words, {opacity: 0, y: -10,}, {opacity: 1, y: 0, stagger: 0.2})
  .fromTo(classSubText.words, {opacity: 0, y: -10}, {opacity: 1, y: 0, stagger: 0.2})
  .fromTo(classInfoText.words, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
  .fromTo(classFactHeader.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
  .fromTo(classFact.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0, stagger:0.02});

  const classImagesTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: classImages,
      start: 'top 80%',
      end: 'bottom bottom',
      ease: 'power1.inOut',
    }
  });

  classImagesTimeline.fromTo(classImages, {opacity: 0, xPercent: 50}, {opacity: 1, xPercent: 0, stagger: 0.15, duration: 0.8});


};


renderSection('#mammals', mammals, mammalsFact)