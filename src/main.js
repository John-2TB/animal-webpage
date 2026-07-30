import './style.css'; 
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Import
import { 
  mammals, 
  mammalsFact,
  mammalImage,
  mammalClass,
  aves,
  avesFact,
  avesImage,
  avesClass,
  reptilia,
  reptiliaFact,
  reptiliaImage,
  reptiliaClass,
  amphibians,
  amphibiansFact,
  amphibianImage,
  amphibianClass,
  pisces,
  piscesFact,
  piscesImage,
  piscesClass,
  insecta,
  insectaFact,
  insectaImage,
  insectaClass,
} from './constants';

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




function renderSection(sectionId, classTextData, classFactData, classImageInfo, sectionClass) {

  const section = document.querySelector(sectionId);
  if (!section) return;

  // xxxxxxxxxxxxxxxxxxxxxxxx
  // DOM Section
  // xxxxxxxxxxxxxxxxxxxxxxxx

  const classInfo = section.querySelector('.class-info');
  const classFactHeader = section.querySelector('.class-fact-header');
  const classFactContainer = section.querySelector('.class-fact');
  const imageInfo = section.querySelectorAll('.image-info');
  const imageSrc = section.querySelectorAll('.image-src');



  // Renders Class Info
  if (classInfo) {
    classInfo.innerHTML = classTextData.map((info) => `
    <p class="font-inter mb-4">${info}</p>
  `).join('');
  };


  // Renders Class Fact Header
  if (classFactHeader) {
    classFactHeader.textContent = `${classFactData.length} Suprising ${sectionClass} Facts`;
  };

  // Renders Class Fact
  if (classFactContainer) {
    classFactContainer.innerHTML = classFactData.map((facts) => `
    <li>
      <strong class="text-text-main">${facts.name}</strong> ${facts.content}
    </li>
  `).join('');
  };

  // Renders Image info
  if (imageInfo) {
    imageInfo.forEach((card, index) => {
      const info = classImageInfo[index];

      if (!info) return;

      card.innerHTML = `
      <h1 class="font-inter">${info.name}</h1>
      <p class="font-inter px-2">${info.specificName} (<span class="italic">${info.botanicalName}</span>)</p>
      <ul class="mt-2 md:mt-4">
        <li class="font-inter px-2">${info.fact}</li>
      </ul>
      `
    });
    
  };

  // Renders The Image src
  if (imageSrc) {
    imageSrc.forEach((src, index) => {
      const image = classImageInfo[index];

      if(!image) return;

      src.src = `${image.src}`
    });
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

  classTimeline.fromTo(classHeaderTextSplit.words, {opacity: 0, y: -10,}, {opacity: 1, y: 0, stagger: 0.2})
  .fromTo(classSubTextSplit.words, {opacity: 0, y: -10}, {opacity: 1, y: 0, stagger: 0.2})
  .fromTo(classInfoSplit.words, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
  .fromTo(classFactHeaderSplit.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0})
  .fromTo(classFactContainerSplit.lines, {opacity: 0, yPercent: -100}, {opacity: 1, yPercent: 0, stagger:0.02});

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

function initFlipOnTap() {
  const flipCards = document.querySelectorAll('.group');

  flipCards.forEach((card) => {
    const inner = card.querySelector('.transform-3d');

    card.addEventListener('click', () => {
      // only act on mobile widths
      if (window.innerWidth < 768) {
        inner.classList.toggle('is-flipped');
      }
    });
  });
}


renderSection('#mammalia', mammals, mammalsFact, mammalImage, mammalClass);
renderSection('#aves', aves, avesFact, avesImage, avesClass);
renderSection('#reptilia', reptilia, reptiliaFact, reptiliaImage, reptiliaClass);
renderSection('#amphibians', amphibians, amphibiansFact, amphibianImage, amphibianClass);
renderSection('#pisces', pisces, piscesFact, piscesImage, piscesClass);
renderSection('#insecta', insecta, insectaFact, insectaImage, insectaClass);

initFlipOnTap();
