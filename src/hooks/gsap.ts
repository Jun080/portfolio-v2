import type { RefObject } from "react";
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollSmoother from 'gsap/ScrollSmoother'
import ScrollToPlugin from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin)

// smooth scroll et scroll vers les ancres
export function useScrollSmooth() {
  useEffect(() => {
    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.3,
      effects: true
    })
    
    const handleClick = (e: Event) => {
      const anchor = e.currentTarget as HTMLAnchorElement
      const href = anchor.getAttribute('href')
      
      if (href?.startsWith('#')) {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          gsap.to(window, {
            duration: 1.3,
            scrollTo: target,
            ease: 'power3.out'
          })
        }
      }
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleClick)
    })

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleClick)
      })
    }
  }, [])
}

// animation du header sauf sur la section projets
export function useHeaderVisibility() {
  useEffect(() => {
    const header = document.querySelector('header')
    const projectsSection = document.querySelector('#projets')
    const scrollContainer = projectsSection?.querySelector('.inline-flex')
    if (!header || !projectsSection || !scrollContainer) return

    let isInProjects = false
    let lastScrollY = 0

    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth
    
    ScrollTrigger.create({
      trigger: projectsSection,
      start: "top top",
      end: () => `+=${scrollWidth}`,
      onEnter: () => { 
        isInProjects = true
        header.classList.remove('header-visible')
      },
      onEnterBack: () => { 
        isInProjects = true
        header.classList.remove('header-visible')
      },
      onLeaveBack: () => { 
        isInProjects = false
      },
      onLeave: () => { 
        isInProjects = false
      }
    })

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollingUp = currentScrollY < lastScrollY

      if (isInProjects) {
        header.classList.remove('header-visible')
      } else {
        if (scrollingUp) {
          header.classList.add('header-visible')
        } else {
          header.classList.remove('header-visible')
        }
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])
}

// stack des cards expériences
export function useStickyCardsAnimation(cardWrappers: RefObject<HTMLDivElement | null>[]) {
  useEffect(() => {
    cardWrappers.forEach((wrapper) => {
      if (!wrapper.current) return;
      const card = wrapper.current.querySelector('.card');
      if (!card) return;
        gsap.timeline({
          scrollTrigger: {
            trigger: wrapper.current,
            start: "top 50px top",
            end: "center top",
            scrub: true,
          }
        })
        .set(card, { scale: 1 })
        .to(card, { scale: 0.6, ease: "none" }, 0.01);
    });
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [cardWrappers]);
}