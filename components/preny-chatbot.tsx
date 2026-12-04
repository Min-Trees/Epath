'use client'

import { useEffect } from 'react'

const MASCOT_URL = '/chatbot/mascot.webp'
const MASCOT_FALLBACK = '/chatbot/mascot.gif'
const SIZE_DESKTOP = 190
const SIZE_MOBILE = 132

/**
 * PrenyChatbot
 * Integrates Preny AI Chatbot widget for EPath Education with an animated
 * 8-frame transparent mascot (WebP primary + GIF fallback).
 */
export function PrenyChatbot() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const applyResponsiveSize = () => {
      const isMobile = window.matchMedia('(max-width: 640px)').matches
      const size = isMobile ? SIZE_MOBILE : SIZE_DESKTOP
      document.documentElement.style.setProperty('--epath-chat-size', `${size}px`)
    }

    applyResponsiveSize()

    // 1. Inject Preny script if not already present
    const hasHost = document.querySelector('#preny-chat-host')
    const hasScript = document.querySelector('script[data-preny-bot-id="6acdb082d9183fe783ba1c26"]')

    if (!hasHost && !hasScript) {
      const script = document.createElement('script')
      script.src = 'https://app.preny.ai/embed-global.js'
      script.async = true
      script.defer = true
      script.setAttribute('data-name-bot', 'EPath Education')
      script.setAttribute('data-image', MASCOT_URL)
      script.setAttribute('data-button-style', `width:${SIZE_DESKTOP}px;height:${SIZE_DESKTOP}px;right:16px;bottom:18px;`)
      script.setAttribute('data-width', '410px')
      script.setAttribute('data-height', '600px')
      script.setAttribute('data-width-mobile', '100%')
      script.setAttribute('data-height-mobile', '86vh')
      script.setAttribute('data-container-style', 'border-radius:16px;box-shadow:0 24px 60px -12px rgba(30,53,112,0.25);border:1px solid #DEDDD6;bottom:24px;right:24px;overflow:hidden;')
      script.setAttribute('data-language', 'vi')
      script.setAttribute('data-preny-bot-id', '6acdb082d9183fe783ba1c26')
      document.body.appendChild(script)
    }

    // 2. Inject custom CSS into Preny's Open Shadow DOM for transparent mascot, float animation, and layout
    const applyShadowStyles = () => {
      const host = document.getElementById('preny-chat-host')
      if (host && host.shadowRoot) {
        const gifImg = host.shadowRoot.getElementById('preny-gif') as HTMLImageElement | null
        if (gifImg) {
          if (!gifImg.src.includes(MASCOT_URL) && !gifImg.src.includes(MASCOT_FALLBACK)) {
            gifImg.src = MASCOT_URL
          }
          gifImg.onerror = () => {
            gifImg.onerror = null
            gifImg.src = MASCOT_FALLBACK
          }
        }

        if (!host.shadowRoot.getElementById('epath-preny-custom-style')) {
          const style = document.createElement('style')
          style.id = 'epath-preny-custom-style'
          style.textContent = `
            #preny-open,
            .preny-open {
              position: fixed !important;
              width: var(--epath-chat-size, ${SIZE_DESKTOP}px) !important;
              height: var(--epath-chat-size, ${SIZE_DESKTOP}px) !important;
              right: 16px !important;
              bottom: 18px !important;
              padding: 0 !important;
              margin: 0 !important;
              border-radius: 0 !important;
              background: transparent !important;
              box-shadow: none !important;
              transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
              cursor: pointer !important;
              overflow: visible !important;
              z-index: 2;
            }
            #preny-open:hover,
            .preny-open:hover {
              transform: scale(1.05) translateY(-3px) !important;
            }
            #preny-open::before,
            .preny-open::before {
              content: '';
              position: absolute;
              left: 50%;
              bottom: -4px;
              width: 74%;
              height: 22px;
              transform: translateX(-50%);
              border-radius: 50%;
              background: radial-gradient(ellipse at center, rgba(24, 32, 56, 0.22), rgba(24, 32, 56, 0));
              animation: epath-mascot-shadow 3.2s ease-in-out infinite;
              pointer-events: none;
            }
            #preny-open:has(#preny-gif[style*="none"])::before,
            .preny-open:has(#preny-gif[style*="none"])::before {
              display: none !important;
            }
            #preny-gif,
            .preny-open img {
              width: 100% !important;
              height: 100% !important;
              object-fit: contain !important;
              object-position: bottom center !important;
              border-radius: 0 !important;
              display: block;
              filter: drop-shadow(0 10px 18px rgba(24, 32, 56, 0.28)) !important;
              animation: epath-mascot-float 3.2s ease-in-out infinite;
              transform-origin: 50% 100%;
            }
            @keyframes epath-mascot-float {
              0%,
              100% {
                transform: translateY(0) scale(1);
              }
              50% {
                transform: translateY(-9px) scale(1.025);
              }
            }
            @keyframes epath-mascot-shadow {
              0%,
              100% {
                transform: translateX(-50%) scale(1);
                opacity: 0.55;
              }
              50% {
                transform: translateX(-50%) scale(0.86);
                opacity: 0.28;
              }
            }
            #preny-chat-container,
            .preny-chat-container {
              width: 410px !important;
              height: 600px !important;
              border-radius: 16px !important;
              border: 1px solid #DEDDD6 !important;
              box-shadow: 0 24px 60px -12px rgba(30, 53, 112, 0.25), 0 4px 16px rgba(0, 0, 0, 0.04) !important;
              bottom: 24px !important;
              right: 24px !important;
              overflow: hidden !important;
            }
            #preny-close {
              background-color: rgba(255, 255, 255, 0.9) !important;
              backdrop-filter: blur(8px) !important;
              border-radius: 8px !important;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
              top: 12px !important;
              right: 12px !important;
              transition: all 0.2s ease !important;
            }
            #preny-close:hover {
              background-color: #ffffff !important;
              transform: scale(1.08) !important;
            }
            @media (max-width: 640px) {
              #preny-open,
              .preny-open {
                width: ${SIZE_MOBILE}px !important;
                height: ${SIZE_MOBILE}px !important;
                right: 10px !important;
                bottom: 16px !important;
              }
              #preny-chat-container,
              .preny-chat-container {
                width: 100% !important;
                height: 86vh !important;
                border-radius: 20px 20px 0 0 !important;
                bottom: 0 !important;
                right: 0 !important;
              }
            }
            @media (prefers-reduced-motion: reduce) {
              #preny-gif,
              .preny-open img,
              #preny-open::before,
              .preny-open::before {
                animation: none !important;
              }
            }
          `
          host.shadowRoot.appendChild(style)
        }
        applyResponsiveSize()
        return true
      }
      return false
    }

    let observer: MutationObserver | null = null
    if (!applyShadowStyles()) {
      observer = new MutationObserver(() => {
        if (applyShadowStyles() && observer) {
          observer.disconnect()
          observer = null
        }
      })
      observer.observe(document.body, { childList: true, subtree: true })
    }

    const intervalId = window.setInterval(() => {
      if (applyShadowStyles()) {
        window.clearInterval(intervalId)
        if (observer) {
          observer.disconnect()
          observer = null
        }
      }
    }, 250)

    const timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId)
    }, 10000)

    // 3. Listen for custom 'epath-open-chat' events (e.g. from AdvisoryLeadPopup or other CTA buttons)
    const handleOpenChat = () => {
      const tryClick = (retries = 12) => {
        const host = document.getElementById('preny-chat-host')
        if (host && host.shadowRoot) {
          const openBtn = host.shadowRoot.getElementById('preny-open')
          if (openBtn) {
            openBtn.click()
            return
          }
        }
        if (retries > 0) {
          setTimeout(() => tryClick(retries - 1), 300)
        }
      }
      tryClick()
    }

    // 4. Check if a trigger was queued before mount
    if (sessionStorage.getItem('epath-wants-chat-open') === '1') {
      sessionStorage.removeItem('epath-wants-chat-open')
      handleOpenChat()
    }

    window.addEventListener('resize', applyResponsiveSize)
    window.addEventListener('epath-open-chat', handleOpenChat)
    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
      if (observer) observer.disconnect()
      window.removeEventListener('resize', applyResponsiveSize)
      window.removeEventListener('epath-open-chat', handleOpenChat)
    }
  }, [])

  return null
}

