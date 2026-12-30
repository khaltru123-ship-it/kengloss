'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://eruvhqoxgwfmzpolason.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_dUoWlHMU2KXJSNJd_KY1jA_mB-CrIOv'
const WEBSITE_ID = 'ken-gloss'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default function CmsBridge() {
  const pathname = usePathname()
  const cmsMode = useRef<'focus' | 'inline' | 'test'>('focus')
  const customTextsRef = useRef<Record<string, string>>({})

  useEffect(() => {
    let active = true
    const cleanups: Array<() => void> = []
    const isInsideCMS = typeof window !== 'undefined' && window.self !== window.top
    const TEXT_TAGS = 'h1, h2, h3, h4, h5, h6, p, a, button, li, figcaption, small, span, b, em'

    const textNodes = (el: Element) =>
      Array.from(el.childNodes).filter((n) => n.nodeType === 3 && n.textContent?.trim())
    const ownText = (el: Element) =>
      textNodes(el)
        .map((n) => n.textContent?.trim() || '')
        .join(' ')

    const run = async () => {
      try {
        const { data } = await supabase
          .from('site_settings')
          .select('*')
          .eq('website_id', WEBSITE_ID)
          .single()

        if (!active) return
        if (data?.custom_texts && typeof data.custom_texts === 'object') {
          customTextsRef.current = data.custom_texts as Record<string, string>
        }
        if (data?.primary_color) {
          document.documentElement.style.setProperty('--primary', data.primary_color)
        }
      } catch (err) {
        console.warn('CMS sync skipped:', err)
      }

      if (!active) return

      const pagePrefix = pathname.replace(/[^a-z0-9]/gi, '_')
      const ct = customTextsRef.current

      // 1. Kumpulkan & terapkan teks
      const textItems: Array<{ el: HTMLElement; key: string; label: string }> = []
      let txtIdx = 0
      document.querySelectorAll<HTMLElement>(TEXT_TAGS).forEach((el) => {
        if (el.closest('script, style, nav.bottomnav')) return
        const raw = ownText(el)
        if (!raw || raw.length < 2) return
        const key = `kg_${pagePrefix}_txt_${txtIdx++}`
        el.dataset.cmsKey = key
        textItems.push({ el, key, label: raw.slice(0, 28) + (raw.length > 28 ? '…' : '') })

        if (ct[key] && el !== document.activeElement) {
          const [first, ...rest] = textNodes(el)
          if (first) {
            first.textContent = ct[key]
            rest.forEach((n) => {
              n.textContent = ''
            })
          }
        }
      })

      // 2. Kumpulkan & terapkan gambar
      const imgItems: Array<{ img: HTMLImageElement; key: string; label: string }> = []
      let imgIdx = 0
      document.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
        const key = img.dataset.cmsImgKey || `img_kg_${pagePrefix}_${imgIdx++}`
        const label = img.alt ? `Foto: ${img.alt.slice(0, 22)}` : `Foto #${imgIdx}`
        img.dataset.cmsImgKey = key
        imgItems.push({ img, key, label })

        if (ct[key]) {
          img.removeAttribute('srcset')
          img.src = ct[key]
        }
      })

      if (!isInsideCMS) return

      // 3. Inject style hover CMS hanya saat di dalam iframe admin
      const styleId = 'cms-auto-style'
      if (!document.getElementById(styleId)) {
        const st = document.createElement('style')
        st.id = styleId
        st.textContent = `
          .cms-auto { cursor: pointer !important; transition: outline 0.15s, background 0.15s; border-radius: 4px; }
          .cms-auto:hover { outline: 2px dashed rgba(249,115,22,0.75); outline-offset: 2px; }
          .cms-auto[contenteditable="true"] { cursor: text !important; outline: 2px solid #f97316 !important; background: rgba(255,255,255,0.45); }
          img.cms-img-auto { cursor: pointer !important; transition: outline 0.15s, filter 0.15s; }
          img.cms-img-auto:hover { outline: 3px dashed #f97316; outline-offset: 2px; filter: brightness(0.95); }
        `
        document.head.appendChild(st)
      }

      const applyMode = (mode: 'focus' | 'inline' | 'test') => {
        cmsMode.current = mode
        const isTest = mode === 'test'
        textItems.forEach(({ el }) => {
          el.classList.toggle('cms-auto', !isTest)
          if (mode === 'inline') el.setAttribute('contenteditable', 'true')
          else el.removeAttribute('contenteditable')
        })
        imgItems.forEach(({ img }) => {
          img.classList.toggle('cms-img-auto', !isTest)
          img.title = isTest ? '' : 'Klik untuk ganti foto (Upload / URL)'
        })
      }

      textItems.forEach(({ el, key, label }) => {
        const onClick = (e: MouseEvent) => {
          if (cmsMode.current === 'test') return
          if (cmsMode.current === 'focus') {
            e.preventDefault()
            e.stopPropagation()
            window.parent.postMessage(
              {
                type: 'CMS_FOCUS_FIELD',
                field: key,
                isCustom: true,
                label,
                currentValue: ownText(el) || el.innerText.trim(),
              },
              '*'
            )
          } else if (el.closest('a, button')) {
            e.preventDefault()
            e.stopPropagation()
          }
        }
        const onInput = () => {
          if (cmsMode.current !== 'inline') return
          window.parent.postMessage(
            {
              type: 'CMS_INLINE_UPDATE',
              field: key,
              isCustom: true,
              label,
              value: el.children.length ? ownText(el) : el.innerText.trim(),
            },
            '*'
          )
        }
        el.addEventListener('click', onClick, true)
        el.addEventListener('input', onInput)
        cleanups.push(() => {
          el.removeEventListener('click', onClick, true)
          el.removeEventListener('input', onInput)
        })
      })

      imgItems.forEach(({ img, key, label }) => {
        const onImgClick = (e: MouseEvent) => {
          if (cmsMode.current === 'test') return
          e.preventDefault()
          e.stopPropagation()
          window.parent.postMessage(
            {
              type: 'CMS_FOCUS_FIELD',
              field: key,
              isImage: true,
              label,
              currentValue: img.currentSrc || img.getAttribute('src') || '',
            },
            '*'
          )
        }
        img.addEventListener('click', onImgClick, true)
        cleanups.push(() => {
          img.removeEventListener('click', onImgClick, true)
        })
      })

      const onMsg = (e: MessageEvent) => {
        if (e.data?.type === 'CMS_SET_MODE') applyMode(e.data.mode)
      }
      window.addEventListener('message', onMsg)
      cleanups.push(() => window.removeEventListener('message', onMsg))

      applyMode(cmsMode.current)
      window.parent.postMessage({ type: 'CMS_READY' }, '*')
    }

    const timer = setTimeout(run, 350)
    return () => {
      active = false
      clearTimeout(timer)
      cleanups.forEach((fn) => fn())
    }
  }, [pathname])

  return null
}
