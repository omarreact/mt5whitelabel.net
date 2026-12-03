(function () {
  if (globalThis.window === undefined) return;
  const SCRIPT_SRC = document.currentScript && document.currentScript.src;
  if (globalThis.window.__NEXSAS_DEMO_SHOWCASE_LOADED__) return;

globalThis.window.__NEXSAS_DEMO_SHOWCASE_LOADED__ = true;

const tech = {
  nextjs: "https://nextsaas-api.vercel.app/api/nextjs?query=homepage",
  html: "https://nextsaas-api.vercel.app/api/html?query=homepage",
  wp: "https://nextsaas-api.vercel.app/api/wp?query=homepage",
};

// Versions with no demo list: only the All-Access card and Purchase button are shown.
const noShowcase = new Set(["hugo"]);

const purchaseByTech = {
  nextjs:
    "https://themeforest.net/checkout/from_item/59610421?license=regular&support=bundle_6month",
  html:
    "https://themeforest.net/checkout/from_item/59358848?license=regular&support=bundle_6month",
  wp:
    "https://themeforest.net/checkout/from_item/61429174?license=regular&support=bundle_6month",
  hugo:
    "https://themeforest.net/checkout/from_item/59809216?license=regular&support=bundle_6month",
};

  // Absolute URL of the pass video. Leave empty to load pixels71.mp4 from the same folder as this script.
  const PASS_VIDEO_URL = "";
  // Vimeo video for the pass card: paste the full Vimeo URL (or just the numeric id). Takes priority over PASS_VIDEO_URL.
  // Can also be set per template with ?vimeo=<url or id> on the script tag.
  const PASS_VIMEO = "https://vimeo.com/1251263292";

  function vimeoSrc(input) {
    const m = String(input || "").match(/(?:vimeo[.]com[/](?:video[/])?|^)([0-9]{5,})(?:[/]([a-f0-9]+))?/i);
    if (!m) return null;
    const q = ["background=1", "autoplay=1", "loop=1", "muted=1", "autopause=0", "playsinline=1", "dnt=1"];
    const hash = m[2] || (String(input).match(/[?&]h=([a-f0-9]+)/i) || [])[1];
    if (hash) q.push("h=" + hash);
    return "https://player.vimeo.com/video/" + m[1] + "?" + q.join("&");
  }
  const STORAGE_KEY = "activeDemoCard";
  const ROOT_ID = "nexsas-demo-showcase-root";

  const styles = `
    #${ROOT_ID} * {
      box-sizing: border-box;
    }

    #${ROOT_ID} .nds-hidden {
      display: none !important;
    }

    #${ROOT_ID} .nds-trigger {
      writing-mode: sideways-lr;
      text-orientation: mixed;
      position: fixed;
      right: 0;
      bottom: 50%;
      transform: translateY(50%);
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 16px;
      border: 0;
      border-radius: 12px 0 0 12px;
      background: #DE4A40;
      padding: 16px 4px 4px 4px;
      cursor: pointer;
      color: #F5F5F7;
      font-weight: 500;
      box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    }

    #${ROOT_ID} .nds-trigger-text {
      font-size: 16px;
      line-height: 150%;
      color: #F5F5F7;
      font-weight: 500;
      letter-spacing: 0.02em;
    }

    #${ROOT_ID} .nds-modal {
      position: fixed;
      inset: 0;
      z-index: 999999;
      height: 100vh;
      width: 100%;
      transform-origin: center center;
      backface-visibility: hidden;
      will-change: transform, opacity, filter;
      transition:
        transform 0.9s cubic-bezier(0.23, 1, 0.32, 1),
        opacity 0.9s cubic-bezier(0.23, 1, 0.32, 1),
        filter 0.9s cubic-bezier(0.23, 1, 0.32, 1);
    }

    #${ROOT_ID} .nds-modal.nds-closed {
      transform: translateX(100%) scale(0.65) rotateY(20deg);
      opacity: 0;
      filter: blur(22px);
      pointer-events: none;
    }

    #${ROOT_ID} .nds-modal.nds-open {
      transform: translateX(0) scale(1) rotateY(0deg);
      opacity: 1;
      filter: blur(0);
      pointer-events: auto;
    }

    #${ROOT_ID} .nds-overlay {
      position: fixed;
      top: 0;
      left: 0;
      height: 100vh;
      width: 100%;
      overflow-y: auto;
      background: #F1F4F6;
      padding: 56px 16px 64px;
      touch-action: pan-y;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
    }

    #${ROOT_ID} .nds-inner {
      max-width: 1560px;
      margin: 0 auto;
    }

    #${ROOT_ID} .nds-heading {
      margin-bottom: 48px;
      text-align: center;
      color: #1c1c1c;
      font-family: Inter, Arial, sans-serif;
      font-size: 48px;
      font-weight: 500;
      line-height: 1.2;
    }

    #${ROOT_ID} .nds-close {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000000;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 6px solid #fff;
      border-radius: 999px;
      background: #23262D;
      padding: 12px;
      cursor: pointer;
      box-shadow: 0 1px 2px rgba(0,0,0,0.15);
    }

    #${ROOT_ID} .nds-list {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 20px;
    }

    #${ROOT_ID} .nds-item {
      grid-column: span 12 / span 12;
    }

    @media (min-width: 768px) {
      #${ROOT_ID} .nds-item {
        grid-column: span 6 / span 6;
      }

      #${ROOT_ID} .nds-close {
        top: 40px;
        right: 40px;
        border-width: 8px;
        padding: 16px;
      }
    }

    @media (min-width: 1280px) {
      #${ROOT_ID} .nds-item {
        grid-column: span 4 / span 4;
      }

      #${ROOT_ID} .nds-list {
        gap: 12px;
      }
    }

    #${ROOT_ID} .nds-card {
      display: block;
      max-width: 500px;
      margin: 0 auto;
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 36px;
      padding: 8px;
      text-decoration: none;
      transition: all 0.3s ease-in-out;
    }

    #${ROOT_ID} .nds-card:hover,
    #${ROOT_ID} .nds-card.nds-active {
      border-color: #8B5CF6;
      box-shadow: 0 0 0 1px #8B5CF6 inset;
    }

    #${ROOT_ID} .nds-card-inner {
      background: #fff;
      border-radius: 28px;
      padding: 8px;
      box-shadow: 0 1px 4px rgba(16,24,40,0.10);
      transition: all 0.4s ease-in-out;
    }

    #${ROOT_ID} .nds-card:hover .nds-card-inner,
    #${ROOT_ID} .nds-card.nds-active .nds-card-inner {
      box-shadow: 0 8px 6px rgba(16,24,40,0.16);
    }

    #${ROOT_ID} .nds-figure {
      max-height: 351px;
      overflow: hidden;
      border-radius: 20px;
      background: #f3f4f6;
    }

    #${ROOT_ID} .nds-image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    #${ROOT_ID} .nds-card-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px 12px;
      color: rgba(15,17,21,0.82);
      text-align: center;
      font-family: Inter, Arial, sans-serif;
      font-size: 18px;
      font-weight: 500;
      line-height: 1.5;
    }

    #${ROOT_ID} .nds-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      background: #C6F56F;
      color: rgba(15,17,21,0.82);
      padding: 5px 16px;
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }

    #${ROOT_ID} .nds-error {
      grid-column: span 12 / span 12;
      padding: 32px 16px;
      text-align: center;
      color: #cbd5e1;
      font-family: Inter, Arial, sans-serif;
    }

    #${ROOT_ID} .nds-purchase-stack {
      position: fixed;
      right: 50px;
      bottom: 50px;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
    }

    /* ---- All-Access Pass card (Pixels71 design system: dark surface, Signal pill CTA) ---- */
    #${ROOT_ID} .nds-pass {
      --p71-ink: #030b01;
      --p71-signal: #87f46c;
      --p71-signal-hover: #7add61;
      --p71-signal-active: #6dc557;
      --p71-dark-surface: #21281f;
      --p71-dark-border: #394137;
      --p71-dark-text: #f0f1ef;
      --p71-dark-muted: #a8ada6;
      --p71-ease-out: cubic-bezier(0.2, 0, 0, 1);
      --p71-dur-fast: 120ms;
      --p71-ease-smooth: cubic-bezier(0.23, 1, 0.32, 1);
      --p71-dur-smooth: 320ms;
      display: block;
      width: min(220px, calc(100vw - 32px));
      border: 1px solid var(--p71-dark-border);
      border-radius: 10px;
      background: var(--p71-ink);
      background-image: linear-gradient(rgb(240 241 239 / 0.08), rgb(240 241 239 / 0.08));
      -webkit-backdrop-filter: blur(16px);
      backdrop-filter: blur(16px);
      padding: 6px;
      text-decoration: none;
      color: var(--p71-dark-text);
      font-family: "Google Sans Flex", "Google Sans", ui-sans-serif, system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      box-shadow: inset 0 1px 0 rgb(240 241 239 / 0.10), 0 8px 32px 0 rgb(3 11 1 / 0.10), 0 2px 8px 0 rgb(3 11 1 / 0.06);
      will-change: transform;
      transition:
        transform var(--p71-dur-smooth) var(--p71-ease-smooth),
        box-shadow var(--p71-dur-smooth) var(--p71-ease-smooth);
    }

    #${ROOT_ID} .nds-pass:hover {
      transform: translateY(-2px);
      box-shadow: inset 0 1px 0 rgb(240 241 239 / 0.10), 0 14px 40px 0 rgb(3 11 1 / 0.18), 0 2px 8px 0 rgb(3 11 1 / 0.08);
    }

    #${ROOT_ID} .nds-pass:focus-visible {
      outline: 2px solid var(--p71-dark-text);
      outline-offset: 2px;
    }

    #${ROOT_ID} .nds-pass-media {
      position: relative;
      margin: 0;
      overflow: hidden;
      border-radius: 6px;
      background: var(--p71-dark-surface) url("data:image/jpeg;base64,/9j//gAPTGF2YzYxLjMuMTAwAP/bAEMACBAQExATFhYWFhYWGhgaGxsbGhoaGhsbGx0dHSIiIh0dHRsbHR0gICIiJSYlIyMiIyYmKCgoMDAuLjg4OkVFU//EALAAAAEEAwEAAAAAAAAAAAAAAAAGBQMEAgEHCAEBAQEBAQEBAAAAAAAAAAAAAAECAwQFBhAAAQMBBAMLBgoKAQUAAwEAAQACEQMhEjEEUUETcVKhYdGSMpEUBSKiUxWB0gZzcrEWI+GyQjTBs5NUgvA1M2JDJIPC0/FVY3S0RGQRAQACAQIEBAQFBQEBAQAAAAABAhEDEjEhUUGRYROhUoFxBNHBQhQiMvBi4bFy8RX/wAARCAEWAbgDASIAAhEAAxEA/9oADAMBAAIRAxEAPwDkdCgKoFhJJgAK27KNYYIII404VmMy1QsacLR61VNVpMytCA5VoiQbeNS9ibdvavjW22YYpQsyGZqsa9rJa4S03m4H1qf0fnYu3LNF5vKumyek+CZJFuVDzDRqm0qIZUlxaGEkYwcEsh3VnpltMg/Gb7SkHc/eUuIaZdib7ZPlLMxjyUj+xPidm8bsj5Vh2R0kXHGIwM47iXPofvY6n/rG+2sR3L3o2wMcNyo32lyzHVcEE/L7Mw5rmnG2VFs2aOFLt3cfeLj4qZO69h/6lF6Cz/mvKZ7S1xXEkTs2aOFGzZo4UtfQee815TPaWvQee815TPaVwmJIvZs0cKNmzRwpZ+g895vyme0tehM95vyme0rgxJG7NmjhRs2aOFLT0HnvN+Uz2ll6Cz/mvKZ7Su2WckTs2aOFGzZo4UuPQOf815TPaWj3Dnx/i8pntLGDOSI2bNHCjZs0cKWXoTO+b8pntLD0PnPN+U32lrbMtYJDZs0cKNmzRwpW+h855vym8qz9DZw/4/Kb7S1snpLM8iP2bNHCjZs0cKWHoXO+b8pvtI9C53zflN9pNlukuMaunM4i9c9Mxkj9mzRwo2bNHClh6Fzvm/Kb7S0e584PueU32k2W6T4OxIbNmjhRs2aOFKv0Tm955TeVZDujNn7nlN5VfTt8M+ASWzZo4UbNmjhSyHcmdOFPym+0pPQWf815TPaXKeSkTs2aOFGzZo4UuPQPeHmvKZ7Sy9Ad4ea8pntLOY6wELs2aOFGzZo4Uu/m/wB4ea8pntLXzf7w815TPaTMdYCF2bNHCjZs0cKXPoDvDzXlM9pHoDvDzXlM9pMx1gIbZs0cKNmzRwpcege8PNeUz2lr0Dn/ADXlM9pMx1hSI2bNHCjZs0cKWnoPPeb8pntLD0LnfN+U32lpcT0I7Zs0cKNmzRwpW+h82PucLeVYeis1vOFvKukUtPCJTEkrs2aOFGzZo4UqvROa3nC3lWfojN7zym8qvp2+GfBkktmzQeta2bNB60r/AEPnPN+U3lWfoXO+b8pvtKbLdJ8AlRlrzS8NN0Ymf49aybQpuGB60rB3Rnw0tuEA4i82D5SyHdWbb/i8pvKrst0kJ1+SYzG22LCbDoNmKiGVY4gAGTxpXu7vzz+kyf3mfkVEO784wghkEf3N5Vdk9JMku/KNpuumZ3UHJgAEtcA7A6UpnZDNuMlkn4zeVHYc3YLpsw8TbNy1X07fDPgpPHIEGCx4ti2y3+At+j3ebqcKUnZM9ZY6zDxjlWXZM8d9zxyp6dvht4BJ9kbeukEHRKs+j28fDyJ+7Dm7165J0lzeVT9kzu8HW3lXSNOe9beEsTkk82b1X1BV6woi7sy7XMrJ/jqbsciu5rJvyoaXOY68XAXCcWxMyBpXmiOWWnXci9vZMv4m/wBNusaE6X2b5vOHKvL1TpFQr3x9xiMbfdia5etWPZv284cqd2PZHTZzhyryPlcq/N1BTYCXOMACBqnE2Jyr92VcsWCoD45u3XNeDdx6JOC8OpqRecconplqLRXlnm9aipT37OcOVaNSnv2c4cq8edljEP6vqWJy0CTfjTC8fp+brl6+L2b9nOHKoC9m/Zzhyrxw9oaVEu1Y2t73si+zft5w5VjfZv284cq8coXo3JuexL7N+3nDlWr7N+znDlXjxaWt6xd7Fvs37OcOVWRUZvm84cq8ZIWp1PJ5Zrl7RL2OEX284cqb6zb5kZm54bsAtIm3xY46F4+QvPM5ZrXbOXq+5DXA5kmSDN5oIjULdetNhpW/indbdG6vMaF2rfHZ6cvUFRoeWxXuxjBHi3bVk5l4tjMFgAiA5tvGda8uoXWdbPb3crRueqC0F9/bmJHhvNu2evWtAAPvbcxb4C5sW+ubF5YQnrf4+75NPtNupN9/HtteoNnhGaNmlwM2a7VuLpnb3sbCRFs8epeXkLfr4/T7vq4ek7pAI282RPhndx/JbbTP7SR6xyrzWrVNgetT9xn9PuYeoQy8G/7JaQACQ5tuNptx5E90nNY0A1Q/jLmzjuryh2abPFuQg5a7jeG6IXzb/wA5dIery0EuPaCJwAc2BwqQtBaB2mIm282TJnTqw3F5FdSY0TJVeG/3CcJXn9PzR7JZDAAa4dDptcLRERj61V2eP+0ecLPKXjhCen5j2OyncIJzRfGoubbu2q29zHCBVa3C0OavFqFn0/NHsOoy80AZktIdMhzZIgiMcNaiNOWtHaTInxXmyZOu3VgvIK0tbPN0i2HsJt1og1WutmS4dWJTSGXSScxexiXNsn12wvKiF2iMOm/yenS2GkHMTZE+GdduKa9mf2k9Y5V52QvfTV29s/NmbZ7PTLS0RNQGBGLbeNWw9m+bzgvLaF3/AHP+Pu82Hq0VGb5vOHKpxUZvm84cq8loWJ+4z+n3XD1qajN83nDlVcvZv284cq8prSnr+SbXqy+zfN5w5VWe5u+b1heZ2Ma4SZ9SsbFv938epWPuMdvdna9D3m75vWFjebvm9YXnsUAcL53P/C3sANT/AOPUuv7r/H3dnoO+3fN6ws77d83rC889nGh/V9Se+7O7G945ptDaGmC1ziYkw3RgLVJ+7iIzNeUebMzjnPZ2u+zfN6xyovt3zescqT7vc6hBu5qpeiyWNidUwZhNXzPqftLOYeVeb/8AR0/7z+Dh62n1c9cfFKtV6tepd2rqhsvN2gI8LvvCcQdKom0lXK1erXDNpUL9my4yY8LfUvK7k1U6RUCmqdI7qiRo9ZHNdjrNqXb0XgWzEhzS02jCwp7zneozIoinT2AohwbDi4m/iSSBakUtLjNIm0W7w57Ymc94P3bakReEaLoj5FGc090guFojAYWcgTMhdHRK8yVCtrSAQtrSAQhCAQhCAQhCAQhCAQhCAQhCAQhCAVqm+51yqqED8zO1Kb77XXXRdkDVoWn5x9Rt1zpAwsHImJCC65wIiViajnXbzpDcOJVEIBCEIBCEIBCEIBCEIBCEIBCEIBCEIBCEIHGjV2Ra4G65pkHQRgVeGbc294h4nXjIBl2nBMCEQoG5xzBAcImYgY9Sk7VUqgtvAgi0WCwD6km0IFJ26qP8nWByJ77kz1DJ55tSq66y49pdBMExExbqSAQsWruiYnuzau6Jjq9Rn3g7qbecMwCYwDHyeIeHWm750936avM+tebkL5/7WnW3j/p4v21OtigaYcDjh67U85zMtrxAf0nu8d2y9HhF3UITE1W37O74Q4GXTJ1WR+a+q+hjlnMfTuTtTpHdUSlqdI7qiQZBpcYAlS7J+9KKbXPdDbFZ2dTf8JUDetK7sHaRwo2DtIUFJCvbB2kLHYnSEFSE8ZCNuCWtfdZVddeLzSW03ESNdqp7F2kLdCr2ereLQ8Q5pbJEhzS02i0WGwoLz8sKzdrl+hYH0yZdRcdR1lh+671G1Vuy1PEJb4SAbcCd0J4rZqkMuG0CKRe8OdTa0gtF0S0vIktvtDmC8cTKT22qH750oM9g7S0dLEn7lp1dSwfSLHhhImzTAnTYozUecXHX5WPWsXPc4ySSdKC/2WpYBdM4W6HXdYAxUbstUaWiwlxAAB1lQbV8ReP8GfltWhVeJhxEmTu6UFoZZ51tETIMzYAZw0EKuaTgWjEuwhYiq8feP8RyDqWN90g3jZhxIMtm+3wmzFa2b5i66dxbNV5sLiUbV++OjFBjcdhdPUs9lUkC6bcFva1JBvGRrWG0fvj1oDZv3ruoo2bz913UVltam/OEY6tC3tam/d1oMdk+Jum3iWhTefunqWxVqNwc4etG0ePvHrQApPP3XdRUKsbapv3darm1BpCEIBCEIBCEIBCEIBCEIBCEIBWGUy/XCrpzodE7qCPYf3cCNgd9wJ6ilHSdO4sRcstPGgaOznfDqR2c74dSevo4xdOj61AgbOznfDqR2c74dSc0IGzs53w6kdnO+HUnNRkwgb+znfBGwO+CdbzLvSN6MI19Swc5sWOmwatetA0upFomZVVOtToJpQPjbFJo8TXS0O8M+En7pkDxDWoGmxSyqyZ6nSO6olLU6R3VEq0t0Xim6ToIVwZi64OESDIsm3cTQrrqrTcim0XRb/durCLpzRJDrARbIEYqy7P1HNuktItsu4zw8KZnVA7BjRuepROcCAA0COHdRT52+oZtFvFu6N1Nm0CoIQX9oFSOKxQqLNKJMiU8VadNkXSx8g2gCz80wAkLO+UDvl2U32Oc1lky4cas1KVJgF1zH22wMLEng4hbvuQOVBrHGHFrRb4nCwJ3OXoAf1aZ4oHKkqHELd8oHu5TmJbF67Mat9uK6KFA/wCRnUOXDjSXvlF8oHSuxjJDS11gMgDqVilTpPHic1u6BomcRuJiLiVu+5ArOzUPPUjbo4bY3VQDKZcBLQC67MDDfJivuRfcgVXZ6Hnae7A07sqGpRpMa4ipTcRqAFuHGk3fci+5BfYGl5mAJGOATu6hRGFSm7DADA4kTo0YpMXit33IH17KbSYLXCJw1zhuq2/L0mxdqUnWTqGrC046kl77kX3IFUcvQ89TNk9EdWKYSBeFgwVO+5avGZQKNtGkTF9gsBmBicRiMMMVdOVywj/YpHTDcEkL7kX3IH2tTpsAuua+ZwAs4Tiq9BlN1jyG2YkTbOCar7loOIQKd1DLgxtWHju2fL9SaajGiYc0xhEWpvvlY3iUFinEmRKeNnS3zepJ8EhZX3IFIyjRdel9NsGyR0uNUSGCYDT6k033aUX3aUEZxKcaPRO6m1OFHolAsR3TnS1rtmAHAES9gkHCwulNVbL1cu4NqNukiRgZHqXoqlkBWo0HQJ2bCTEz4BxrmvvDSFPN5dpIpjZYgYeJ1sa13mtYjlM5cIm2eccnNrp0HqWko9m0WdsYmCqLr3C8H29IYFcHVEhYIQZLS0tIBC0hBDV6BTSnWr0CmlFPIwVg3CGw26QAHQSQ6Pv2km8fvatCrjBXarqbrtxlyGgG2ZOlEMFTpHdUSlqdI7qiWmgp5ZLfCYHStx5FArBFOWWnDxbugLImvUd47r+tUU4BuX37tyFSfdB8JJHGoI0IQgEIQqLVE0g76UOLY+7jPWFkDRi0Om3Xq1fkqmKyunQepBacaMGA+dWhUllB0FEHQUGKFlB0FEHQUGKFlB0FEHQUGKFlB0HqW7p0HqQYIWbWucYaC46AJPArPZ63mqvMdyIKaFc7PW81V5juRHZ63mqvMdyIKaFc7PW81V5juRHZ6/mqvMdyIKaFc7PW81U5juRHZ63mqvMdyIKaFc7PW81V5juRa2FYf4qnMdyIKiFkAXGACToAkqxsK3m6nMdyIKqFa2FXzdTmO5EbCr5upzHcigqoVnYVfN1OY7kRsavm6nNdyIKyFa2FbzdTmO5EbCr5upzHciCqhWthV83U5juRa2NUf46nNdyIKycaOB3U3K/S6J3VQohVzMBu2qgNwF98CNGqziWGYbXvN2rnVHEWEuLzE4W/Inz0f3k8AsoZgtcARHRI1ESYhVs1QrZerRbmgaXhmy0hsx12KIYLj96epauO3pTyW0p/FmONjrE3VSGuFyqX2AzBEHQqitcdhB6kBrjqK3tHb4o2jhrKK1ddoKwIIxsUm0eJ8RtUZcXGTagxQtLSCKr0CmpOlTolNaKe2WRNongT5m6mXqXdk1rSHP6LS0XLLgdJN5+N5yY2ACJwnVoT3m+zeHYgDxPHhv2sEXHOvz4zbMWKskhU6R3VEpanSO6olWgrJpgXPEPEJP8AbuqstLIcBRaRO1YOI/Um9CFAIQhAIQhUSNTxk8wMrmKdZ1NtYMMljsHWRx4YizFM7U50GkvBwAm0sLxOggL014NOlD3loh09gpn+2acfoZ4VL856H/rqPWz/ALSR7mMJs2Btt+gqAGz+IAWMUgPEKIh2OxqQRo/IhXbClh85qH/r6XWz/srM+8tAD8BRPrb1/wBFJBzKZILW0Y+BqcXX6tCwIYYN2hbYAKNWNHrsCYgLH5z0P/XUetn/AGlQr+8FGvTcwZJtMmPE1zJEGfNDHApPtDMIoxOJo1BZMwTyqIGi8N/osi2Nk8xpHH69SxtpMxOJzH1WGY7yphtQbG/fYWeN0hs/eAjEJJpVPNNzSP8AXBLThSqAg7ulJXBdoV1X3QA9JVrMKD44vG1ek5Xm33Q/mNf4B/22r0ivE5CY1qKo5wYS0XjZGvXjZjAtgYoqMFRjmGYcIMYppdk2TN6pMGPEYB1EDi1biDDtVeI2FsH71kjAEWEE4wTgcVj2jMiw5e0G0yYPi+7ZotWLslSLi76STod9WK2ckw3gS+6SC0CZbE6902aICgusr1XEXqJa0/evYDTF0Wa9xOqTZyFFwM7W2yL1kaIhXKWUZSLXB1SzUXWYRaIgnjVDxK2sVsKDy93VVZl+8M89wENvgWYTXAsXW+0HRwri2Uu9q7xvTEuw+HCWnbhEwvn6u7dy6PZT09vPjmfAsHZi4C5xAAxNqlbXDvvDrSGZm9s67IEg48QmLLepSU3123mF+XtF2wmG3bQZ13reIrnSLTznLN9v6cFkcw0feHWmhtR1atek3QYYNRjEqqxtZ9jTQlpDQHTaQJmbJJ12W4J0y3aWUw07MRYCbbPzws3V6Ih5D615NC9brM8SbW5hrhY6Vfc52xIlgF0iz4pSBdtzSqMmgJGkzYcBow6o1KYQ91u8KTLNpbriSqDO9mSW43i0XnWRbq3VzJ1QjEqwyHOZO+b8qxEc8t7pxjt9IJLOADM1wLAKtT7ZWFLolSZz8VmPhqn2yoqfRK+ijqdL3cz9Skx4rUgHNDg2++QCJ1NhJjPd35jJVWU6pD3PbebdJdZMawCu736nZcqaLmmGMJAqMbPhbjMyMQRxrm/vDUY/OZa86GikA4sMkeI22SoOcbJ+9KxuOE2Gy0p0/wBaya9XG0Xfz6wsf9aRNWobHTYZBEXdVs2oihsqm9Kr4J7AysGa9W3Dwmzdst/ixMRxMW2ojaxWkINoWkII6nRKbE5P6JTcqp4bYE95ylQpmnsX3wWAutmHaEytFkK/WptZF0zjrB3DZp0LvWP425R259/kzMd8k7U6R3VEpanSO6olybZiCbTClLWjB0quhZU4tpUyBNQN9SoOEGxYrSiBCEKqEIQiJGq62tVpiGve0aASBaqbQSbLVPddoPUV6qcGoWxma4Mio/Xr08ScHDMhv9cEObejaTqvQRjIw3UyXXaHdRW4dod1FdGl5lSvUJAquB43xOrWQr5bmA2/2lnRw2pvRExGniTDddod1Fbh2h3UVPmLQrV3GNo+2y1xi2y1Y1L9NxbfvcbXSLeNV4dod1FEO0O6itLnDLaP3xUbiXGTat3XaD1FF12g9RQmZnu6n7okN7xzEmAKD7T8I1eiNtS84znDlXl7uH8Tmvgj+lYukwuFabu7wX1Nk4w6xtqXnGc4cqxNal51g/eauTQs6dShRderkBoHWdzWtW04rGZliurNpxEOrbal51nOatbWn51vOakO7vXu6qy65rwIi9sojjBSdc0A2EOBtBGsLlSK34S76k30+c15OrmpTP8AmaNxzVIK1If5WHdc1cghahWPtaVnMTOfrP4vH63k7FtqXnGc5vKshWpEgCoznDlXG4UjB427o+VdvR82vWno5ZTMZjvD4zv06zbVaTBe1p45/wDCUfcuUpZ3vLvCjVBLSKh8JgyK4i1dJPut3cTMV/1n1L5lq5l9KsVz/LOPJxtzWC11QcUA/Lgk4Kl197G3WvRjfdru9gIG3giINSz5MVB81e7dFf8AWfUsbZeyttOueXs5lkK5rkhrQ0t0vAFuiU91M2aBuOdbA1tdwwluz3Y7uY4OArSLf6n1J19CZPRU5/1LjNLZ8vqtr0mOUc/77Ob9pdUZBILXDRik1mWsYBGvSu3ehcnoqc/6lWqdwZGrF4VbP7/qWI0755zyee01mODz0+0YrOk+HsH9zflXeT7td3nVW/WfUts92u72uaQKthBtqaPUvVtcoxjnnlweZM5+KzHw1T7ZUdLAqXO/isx8NV+2VDSwK9LK0xr6s7NhfGjG2cBicCtN8VgWw/ZmWEzdukRqMyD1qdtRr3NL2w0WGNfCs88+Triu2Zz/AC5YjH5sthU3vyKBzS2wp2nJ6a+B0QDxWkxulU62wgbM1CZtvxhHFrngVcVFC0hBtC0tIMkLSEEb+iU3q+/olN6oeG4K29gZdgg3hPGN1Vm2hWXsuBpmQ4SEXtJjqdI7qiUtTpHdUS0JGuumYB3VNtf7WqqroNHeu61FQOfeHRA3FArrjRu2B17g+VUlECEIQZTisUIQdh9y/wAdX/8Axz+kYvStnEvNHuYYzuYP/wDnP22L0SKi+frfcV0ZiJzzjPI59JX4GgIgaAk5mRnHuGxqtpiLQRMnqKqMZ3gCb1djrLAABbzVqmvpXx/OIme05y7RWs1z6lM/Dzz/AMwV0DQEQNASau5/fDyeRZBue1uHk8i+n6f+dPFzwUcDQEQNASbuZ4ffHW3kT+29dE4wJ3VztXb+qJ+jnE57TCWBoCIGhYWrILk08v8AdP8AMu8P+X/9hq6EQkB3R/M+8P8Al/TtXRivoaXB83W/q+SoQkLUF7OkPJgOEDQCLIXQkke86lOjs7PpHHwEDRpPyLWrGa/Q0Lbb8OJ+y1RtSpUpXn3AQGk2tJi0TrE8Sncy6S0RAJAjD1KhRzJo5fa1KJYCBaSILjgGiZMniTrN7xabeteXQjnMvofd2zWsKsIhWYUUL6b4aKFk0eJu6PlWULNo8Q3R8qLBMe7X84z3xa36YLvi4H7tfzjPfFrfpguo1O9BTqOZsibpIm9jHqXwr3rT+qcP0dNO2pyrGcFWonTBg6urgSZb3oD/AIjzvqTg3OB/3OH6lyjW0+v/AF1nQ1I4194Tja637u5xeBWQP/o/qb7KjbVB+7/HUrIg6l0i9Z7uM0tHZDE/fqdQ9lTMBH3nO+MAPkAUwAWcLplzwwWxisoRFoTI8SZ38VmPhqn2yoaeBU2d/FZj4ar9sqCngVtCoGTploO2xAJAaLPKTfWoim5oa68HCQSLv5ldqylXuY3WPOXaBSpm+XkS+6JHSxBnUkP327IDN0Tlrj6dz6QUzIJvGyZxjjXGJnLHMhzRc3RoxWWxdxdavX8lH9OrrtvCzct1JrqXC91wENnwh1pA411aYOF0wVgtIQbQtIQbQtIQYP6JTer7+iVQVDy3BWXMLYJwdgVFSF6xONag6mBekWWToWgmKnSO6olLU6R3VEihW2tp63x/A4lUV4UZjxstE48G6orF7KYBuvk2WRH8QqS2bFpRkIQhAIQhFdA93O8sv3Zm31MxeuPpFktF6DeBtGMWLtXzq7oH36n6py8uUywO8YJHFir97K7yp1jlXO1Yt/8AI/OB6X+dndO/qfqnKk73w7uBIDazhpuRPXavMJibMNSxSKxHn4fkscu2f78np755d37ytzRyrM++Hd0CBWJOIuYcq8vIXXl0amYntEeP4vT3zx7v3lbmqZvvh3aQZ2zdAuTPUvLaFeXwx7/iw9S/O/uz/wC3MWQ97+7NZrD/AIyvLCuB1GLWundU5dP+oV3d3eNHL53M1ql4Nrh8QJLb1QPExxCLEtvTeQ84/wDVuXF6ZYHeMFwg2CxWT2bVtPXC3FphytSLTmXXPTWR84/9W5JzOd45au+mWvkU3giWOtHrC50+7eNybuqcfWolLWme+PLqzGnWOfN1Z3emWrZigKtUmhTdegU3dREY6p0JXZn3g7uqUwGPdekf4nCy3XC89oXlmkWtW2Z/jwxPL5u2OvN2+t35kfodm5xsIq+Bwt02/kox33kR95x/cdyLiiF6q2msYzn68XGdOsu3enclpPMdyLfp7Jz0nYjBjtS4grodRi1jp4it75lPSjzL3uTvXL5LvHMV619rKwqQQLxbeeHCQOqxKat313e+o9wqPhziR9G7kXFqZYD4wSIOGnUrv+rGFXgXivpxqccvpaerbSmZjHN0qt3xldk8U6jw8tN3wOFqR3pXMDCvVH7zuVJqps5+jvRH3sZVdZrpVpw911Na+px5fQr/AExm/wBprj95yz9M539rr84pGoXbbHSHmzPWSz9NZ39rzHPcnTJd+16eZourZquaQeC8EudLddmtc4QrgepvnV3X52p+qfyLQ96u6xbtan6p68tK2w0gPE1xMnAxZZ9axt5tZFeoKtarUFge97gDjDnErdPBU1bpmxdWFu4dIW7h0hX6dak1sPpXjem9egxZ4cDZyqSnmKLGwaAcZ6RduWQQRqn6lENlw6Qi4dITrUzNF7HBtBrCcHA4YcXEetSjN0NeVZ6nHkKBmuHSFOMu92EKShUa17S5geBMtJiZH5JXUalJz2EUWgCZE9KcNWpc7W2whON7urvwu9f1K83uXOOwDOd9S6fSFN48NMMwwKVlCivjX+5tWeWPB55u4cO4M8dVPn/UmapkTRe5j6+Va5pgg1bQdHRXqdtMLzN3j3fm+3ZsjKVnh1WoWuDHkQTIIIEFdtDWtqzOZiMR0/FqszJN5ik6j4XQZAcC0y1zTgQUzJVd4MdSbQY4XXNy9MOacWm84wRqMEWJKr6tZzDsUFImRCu1HPLbcN2VSpG6bU6V64qgWNEADwiJjWV1CTqdI7qiUtTpHdUSNBWti+7eiwfx+aqqxs6mpruFRVdaUpY4CSCFEoyEIQgEIQitrK67Qeorqnug1pz1UkAxQMSMPG3BeionVwKNYeIbrtB6ii67Qeor27dO94FGQd7wLOW9rxLddoPUUXToPUV7Xg709SIdvT1Kbl2ebxRdOg9RRdOg9RXteDvD1LO6d7wJuNnm8TXXaD1FF06D1Fe3bv8AbwLcCcB1LWWdrw/itwdB6kvciW0u8c1AEA1Q2zD6TVosXTGUalemHg02tcYF90SeJea+rFJ5vFfUik83naDoK1B0FdmzF6i91N1jmmCmB9RajUz2WNTPZziDoKISve9VC5dsu2Sbt0FCUN4rO69aUm4RCUlx/GojIsKKT63BXQvd2jSr5uq2oxrwKZIDgCJvDSu1ju7J/s9HmBTI8pQUQV6X7xyOVp5Wq5tCk0hpghoBwXPWUaZaDcZ1BTJiXKoKIOgrr4oUj9xnUFNsKWpjepMrhxuDoKIOg9S7a1gZgANxRuFqZHFoOg9SIOg9S7W2dWpVnPcfvFMjjas0w8zdEqN/Td8Y/Kr9DondW0YXKm94RyouVN7wjlT5FKOk7chaAp2y442WYhAyXKu94RyouVd7wjlT2BTky4xZbCIpz0nRAtjXrQMlyrveEcqyu1dHD9ae7tKOm6dxYRTnpGIss1oGiK2g8761v6f+7nfWngNpkCXGdYjBaLaYbY4k6IsUwhp/2P7ud9aP9j+7nfWri1KKaqgqRLh68VTTxVPgKZ1Q9AyFksQIWS0xJpqdI7qiUtTpHdUSNhT7V8ReMKBCgkL3OxJKiW0KDSFtCI0hbWkV1j3Q/G1vgD9tq9I0rQd1ebPdH8ZW+AP22r0dRaHCdBMesLnPF1jgsuDmD6MBRTXOpoWQBOsD1KS67U7gVZbt8N6Nc2fXYswI0epYmwWwViNBAH8bgVRaWEA2rEE8Ubqrz/a3+PUgswNCbHmH9Sv8YukpprH6Q+pZluvF5QD7mezR/wDpV/SJf5XvbLU6VJtanVcaTnkXXANdeIPiEiYIwwXMqx/28z8JU+2U+0KeVdTBqVbr7x8MkeEAgWxEl0HHBcr6db8XjvSL8VnO54ZrMVKoBaHmQNYshMTqhKd6NLKuBvvYIqECakSwXsbOIQbJnELVKhlKgN+tszfIAlphomN0kR4uitxWIjENRWI5GGVhKUzMplXwBmJMBx6IjTjYIxjFN1Wjl20nOZWvOEQ0xbaQeUcS6Nmm9Cv9qfduzZER18pTUhVT2M9VaAAbBEWDV6k1udeMqBbQLn3X/G1vgj9tq76AuB+6/wCNrfBH7bV38LnPFuDF3mP9Ot8R3yFcuoiWjcXWO8ROVq/Ed8hXKaZIA41FWYtWVsq3eESFW1oLIOpVal66bt0nVJgScJKzD/rWNrrBifWg507O5mhVMvwMOZYRuD8ilm502gRMcKvN7nfmy7tIaw+GDTEYadM9StZzJuy4vTeZMcY3VGpjo4fU6bvjH5Vbomw7qqVOm74x+VSMcAF3cijy7WVL1592BI5E3FypXxpW740qNZ5RyLzvDJ0stRY5lQOkMh20a7a3wSYYGgtuRDrSLQk3Qayo8NfVbSB++4EgbsJmvN0ovjSqyecw1lOoWsqCq0R4hhMWjXgdattp0jRv7cB0E3NfhxGPSmLuls6xCTd8aUXm6UDtQAqVWNJgONqtZqnsKkAyDaLZMcaT98aUXxpV5eefry8HXdG3btjOc7u/0LHu/LUsy2uatYUQxrbjiW9InQSC4BoNjbcEmplU7w0rd8aVHJLUPgKa1be4EQqiB6CyWANiyWmDVU6R3VEpanSO6okbWqIpl30hIbBw0xZqOtXjRysWZgkwTGzIFgMC067AN1NrIveIFw0BWfBDvo3cWNnCoLYo5Qgf7DgTEjZzdPGZUgo5P9pdjH9M9ap/Qz0KgUZ2W8fr19SiL1Onk7njquvy4EAWQCLpHh1idaj2WUJP07gLxA8BNk2E7qqjZa2VMTr6tSrvu2XQRu6UEtZlNhGzqbQRabpbB0fWqaEIrqvuj+MrfAH7bV6Sy/RO6vN3uj+NrfAH7bV6TodE7q593b9K5A0BZQAhbWnJXqSBYCeIKiXPP+N/8fvJ2QphqJ8lNj3GwsLeOzlKrFz/ADb+D2k6oUxPVcx0Njajh/jdwcpVKt/UPqT+mKsPpD6lJhusxnhh4/r/AIrMfC1PtlTt2UC8HzbN3gxVfMfisx8LU+2VmyvUpiGugepdHBMNjoqbnHb9SyOw3tTg4Vh2qtvuAciwGYqgQHWDiHIiMhsbZv8AFhZurc0NFTVrGGvhVBbAJMAEnQLSoi7NCcHxbrE8SznL6KnAquyq+bqcx3IjZVfN1OY7kQZP2ci5eGmVCpNlV83U5juRYEFpggg6CCPlRS691vxtb4E/bau9XoXBPdf8bW+BP22rslXM0aXTq02fGcB8pWZbhYzThUovYSGyInRIhIZuWp0mkfSvIFhuXWz6z8qca/eWWcxwp5igHEEAvcbu6YBwSXq5/O08mLtKlmGYGvSvGY0tEFp0kiFl3iODBoq7Z1BovuuX5aNRMWi3AqJ7alIgPa5h0OEJx7i71o1a2zfScyrVkCoTLXXbbgMAjTrtTr35VDXU2nWUZtykl6d4ukWp9ybL9cWHwyT+XCuF1qrzVcbxHiMQYi3iXVO6M8xzW09rUqVjbDgBhiL1l6dU2qzCRzdWJITRnCOzvvYXDPVyqu/NVGdOi8N1kRyrnneXeRzIuMBa0ETx8W4s5eimlbUnEY4ZmejmL+k7dPyqNSP6R3So13eEIQhAIQhAIQhAIQhAIQhAIQhA8hZLBuCzWmDVU6R3VEpanSO6okbWKRIdY4MsxKcZcf8A+hmH8alc7p7vHeeaFAvNMFrnFwF4+EYRIXTB7pZcmBnXEzEbNuPO4l5rataTiZcbalaziZckkz/Wbhj68Ai8+f6zcMdAkWYLrw90KDsM644/426sfv6lF808t+3H9W321z9fT6+0ufrU6+0uS3nnGs2yCOFU6rnE3XOvRhotXV817sUaGVrV6ebNTZMLouCDAmJDrLFx9dq3rfhLrW0W4NIQhdXV1j3Q/G1vgD9tq9KUrAd1eVPdvP5fu/NvfmHFjX0iwOgkA3gbYk6l2z5x916s2B/x1PYWW+zpAnRwrNc0HvJ3b+2D9XU9hb+cndv7WOZU9hQw6Kx7ajQ5pkHDEfKpVzP5yd2/tfkVPYWvnJ3d+2eRU9hUw6ahc0+cndv7WOZU9hHzk7t/axzKnsIYdKTPVHjPqSN+cndv7YOZU9hYH3i7qxOaB/cqT9hRY5PN2Y/FZj4Wp9spQZYZXs4NQU74qjpOIc5ujibpMEaYSWq1RUr1agwe97huOcSo74WnMq6zcpsnXSy/eEXcZmTg6LoFnRgkSCmC43fhUrwReCIlS493P5nR3Kn2CkFfCzbVuEOa4tIwIJBHrCxaN1ZjrGGLRmJjrD2KDXvmbobNmkj+IQDXvibpZJ03o1LyP27MftFb9Y/lR27MftFb9Y/lXyv21vjjw/2+d+3t8UeD1iTm/wD58K4x71/i6GnY288rmvbsx+0Vv1j+VVX13VDee9zzpcST1ld9PQtS2ZtE/J209KaWzM5+SFlapRLrj3MvC6bpIkThI1KHaH16cT1lOWT7Iap7VtbkSNnEkzgZ1Quh0c73BRwyz3HS9l/7TyvoPc5QC9xsknitXSO58l3nSeKjBsabukKsgPHxOlOgwEq2+8PdtP8Ap0nM+LSYPkKxd7x5I+d5o9pRqJweK1L6Sm5xAFJwe1rbPHp3OLWkX7x1g59KHfdd+Stv78ybrfpTutHtJtq94d35gt2jZAnpMk+pYw1nLmrqFVrG1CxwY/ou1FDaNQ4BdFbm+7ez0aVQ1H7MGRdIE2xBB1Sqm27pvSG1BxG+R1SVrn0dq+lH9W6f/MxH/TUytXY2HV6j9V0OJb6ycVQc621OJZ3ccK9ZvX7KoOo5U4Zp3raT+SmHqt9xGzZp02RPGc5mfmY3dI7pWCyOJWK6vmBCEIBCEIBCEIBCEIBCEIBCEIHhuCzWDcFmtMGqp0juqJS1Okd1RI2UvdOfHduaFcsNQBrm3QYPiGMrprfezLNJIybwTbIe3kXDVpeW+jS85mPeXC2lS85mPeXcR715YYZN4/fbyLH51ZX9idz28i4ghcv2+n0nxlz9DT6T4y7DmveahWytehTyrmGqwtm+2BIiTAtXHkIXelK6f9MYy71pWnAIQhdnRKy7PiJAjhV2MtvqnULU2rSDN0SYw1SsVpCDaFpCDaFpCC4zYx4r88ULY2Ns38bMOjyqkhBZp7O99JeuwejjOpWYy/itqartg9cpuQs4Q43ctvqnUFgBQItLwYGFsmLdy1UUJhMMnBt43ZjVOMLBZLS000pW3fvT6lGhBYinI6UQevUsm7LXe9UYKqhBPTuXvHN2DhjOpW4y2+qdQTatIJn3A43CSOPFRIQgEIWkG0IQguM2MeK/PFCBsbZv9Ixh0bI9eKprSDaEIQCEIQCEIQCEIQCEIQCEIQCEIQPDcFmo24KRaYNVTpHdUSlqdI7qiRsLS2tKKEIQoBCEIBCEIjp3upSp1M7Vvta67RJF4AwbzRNvEvQIoUfNU+Y3kXBfdH8ZW+AP22r0OxBEMtRP+KlzG8iZ+8aNGnlyRSpjxsHQbvtxKUuABOhJzMVjXog0YJvNPis8E+LpYGJhTLWJIPuusaWV2fZ6byC833NZLAXHG8McSAdQT3ncxlapbRbSa14c3BjPFIwkDjhJitnKdGaLC2k4gNu1jgzEG9q3DNhTW3aU9nUZSvwZJBDmOjRdJ/JE4FmM3QOXq030afhBBdcbLWFptNk2RqViiQTloy1MU3eF3gadVlhaCFzUZsURVvgi+Is9enUuq5Fr6mWytW8CSGvJOsaORYnOULfs1DzNLmM5FTdTy+Ao0j/xs5Ft1QuUC6DyiKN7N12NAAa+pA0APgJ4dl3O+6wbgWeTaHd45r41X9IlLVc1rg1pBOviQI85YjQsRl3Y2YSli2nLhu+2sLrWtlxA+iGJHGshIHLmJstjhWbss5rTYLLU9VMxRDGtbLnC7OoWYpqqZx1SyxoOjHrQQnLEYwFQc0A2QVi+oSTJndUd7wu9SomvN3gTpUzOXflm0m5RjKoia94lzoJ+7EW4JPXluVR0T3Qo06veFW+xr7tFxbeAMG+0SJ4l6I7JSs8NP9VT5F5/9zP5hX+AP6Rq9KrEqpdmoeZpcxvIjs1DzNLmN5FdWlBR7NQ81S/Vs5Edmoeapfq2ciuyNIRI0jrUyKfZqHmqXMbyLfZqHmaXMbyK3I0hZK5RROWoeapcxvIsBlaGulSP/GzkTitoPCuaaG5is0CAKjwBoAcbFRThm/xNf4Wp9spvXQCEIQCEIQCEIQCEIQCEIQCEIQO7cFIo24KRaYNVTpHdUSlqdI7qiRsLS2tKKEIQoBCEIBCEIjq3uj+MrfAH7bV6EC88+6X4yt8AfttXolg0oJwJUXZ2kg4AYAWfmrwCxcSMIPrhTGVyqnLUHGXUqbicS5jST6yFoUKDOjSpDcY0fIFMXqg58ojGpTouxpUzusafyVcAAAAAAYAWAbgWiXThPr+pZKgWSxWhM4Wbv1IPKxqGnnMzBialQeWp7xKt5bJ9t7wzTL9yHVXTE/5IjEaUrHe79dtoqMO6HD8imYTEkSXVBaHuHrKovLjiSfFrXQD3HnNWzM8Z4+JUHdxZ23wt32PBhisZhrEkQCdqf3vkKrU3TUbuhLN3cedYdoWCHagbRfsEiLMbdCaz3RnMuRUewXWWuN4WALeY6m2TA5rr5brtPqx+RSD+m/8Ad+VWaVGoL1a74DfbOk6Fl2Wu1jmmm6TdIEYgHFMw6TSYrFus29jaFZWGwrNxpu6lIA7W09S04c3S/cz+YV/gD+kavSq81+5v8wr/AADv0jV6UXKWwm+uTAiZEmz4p/gJwVE0BeLpNpnhn6llYM9wXCLrz4ZjXet1xjaVYFtwXSLogabADJkaRCtOYaDC5gc8+ERuCJw61Su2mx1hPr8YOjSSdyVGwWiJc14wbdbbMiJE6xKfWmQNzXiqooNkGTZEepsdcKWnSFOY4uBGZb2tMPDC9geRIZeF4jTdmVZXGsx3Hnn95Gsyp4X1L+2vAOptvA7INmTYuyKp055/LyeGs3+Jr/C1PtlNycc3+Jr/AAtT7ZTcurIQhCAQhCAQhCAQhCAQhCAQhCB2ZgpVEzBSqoaqnSO6olLU6R3VEqoWltaUAhCFFCELaI0hCEHTPdasyhm6pcHGaJFkb9ukhd3HeNEaqnU32l507h/E1Pgj9oLq6iF96To72p1N9pVnd5UdFTqb7SR6gKyhVnvGloqdTfaUfb6Oip1N9pJArSBYdvo6KnU32kdvo6KnU32kj0IFh2+joqdTfaWxn6Oip1N9pI5bQcoo5p+WzuaqMiS6pjoNSV1VmY7xiL+XsaI8LjiQI1evgXFnfiMx8Z/213Jn/Qz7QWzMqAzfeZeRtKDfDqY42CcLf/KRPziz9pvNnVDRFoxI18WCXTf6h+IflK4SfzVwZkuT7w5514F7RZALWgRYbdc42caaWd8Z2YNS+DiHCUnPvH1qJvSG6riFzJbDvirUBbUp0nxb0RudadqXfAqEOdRaXNBAILhYfXHAud08XbhV3LrjMQ9cz/GvzdOHeVIjxUeGeRYsr5fMYUyPUOUpIjondPyJxyWK5TCQfvdD+Z5r4J/6Vq9Hrzj7o/zPNfBP/StXo04LrLzqlKu2teug+EwZjlKsmdRhMOR/y/GKUKyit9Jpb1LH6TS1WCsVpphFQ629SnQFtRAhCER4Zzf4mv8AC1PtlNycc3+Jr/C1PtlNy6gQhCAQhCAQhCAQhCAQhCAQhCD/2Q==") center / cover no-repeat;
      aspect-ratio: 16 / 10;
    }

    #${ROOT_ID} .nds-pass-video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    #${ROOT_ID} .nds-pass-frame {
      position: absolute;
      inset: 0;
      border: 0;
      pointer-events: none;
    }

    #${ROOT_ID} .nds-pass-media::after {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(180deg, rgb(3 11 1 / 0) 0%, rgb(3 11 1 / 0.5) 52%, rgb(3 11 1 / 0.94) 100%);
    }

    #${ROOT_ID} .nds-pass-copy {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 0 12px 12px;
    }

    #${ROOT_ID} .nds-pass-headline {
      color: var(--p71-dark-text);
      font-size: 13px;
      font-weight: 500;
      letter-spacing: -0.01em;
      line-height: 1.2;
    }

    #${ROOT_ID} .nds-pass-sub {
      color: var(--p71-dark-muted);
      font-size: 11px;
      font-weight: 400;
      letter-spacing: 0.005em;
      line-height: 1.4;
    }

    #${ROOT_ID} .nds-pass-cta {
      position: relative;
      margin-top: 6px;
      display: flex;
      align-items: stretch;
      gap: 4px;
    }

    #${ROOT_ID} .nds-pass-label {
      display: inline-flex;
      flex: 1;
      align-items: center;
      height: 40px;
      min-width: 0;
      border: 1px solid var(--p71-dark-border);
      border-radius: 10px;
      background: rgb(240 241 239 / 0.08);
      -webkit-backdrop-filter: blur(16px);
      backdrop-filter: blur(16px);
      box-shadow: inset 0 1px 0 rgb(240 241 239 / 0.10);
      padding: 0 10px 0 12px;
      color: var(--p71-dark-text);
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.01em;
      line-height: 1;
      white-space: nowrap;
      transition: background-color var(--p71-dur-smooth) var(--p71-ease-smooth);
    }

    #${ROOT_ID} .nds-pass:hover .nds-pass-label {
      background: var(--p71-dark-surface);
    }

    #${ROOT_ID} .nds-pass-live {
      width: 6px;
      height: 6px;
      margin-right: 8px;
      flex-shrink: 0;
      border-radius: 9999px;
      background: var(--p71-signal);
      animation: nds-live 1.8s ease-in-out infinite;
    }

    #${ROOT_ID} .nds-pass-amount {
      margin-left: auto;
      padding-left: 8px;
      color: var(--p71-signal);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    #${ROOT_ID} .nds-pass-icon {
      display: grid;
      width: 40px;
      height: 40px;
      flex-shrink: 0;
      place-items: center;
      border-radius: 10px;
      background: var(--p71-signal);
      color: var(--p71-ink);
      transition: background-color var(--p71-dur-smooth) var(--p71-ease-smooth);
    }

    #${ROOT_ID} .nds-pass:hover .nds-pass-icon {
      background: var(--p71-signal-hover);
    }

    #${ROOT_ID} .nds-pass:active .nds-pass-icon {
      background: var(--p71-signal-active);
    }

    #${ROOT_ID} .nds-pass-icon circle {
      fill: currentColor;
    }

    #${ROOT_ID} .nds-pass:hover .nds-pass-icon circle {
      animation: nds-dot 0.7s var(--p71-ease-smooth) calc(var(--i) * 25ms) 1;
    }

    #${ROOT_ID} .nds-star {
      position: absolute;
      pointer-events: none;
      background: currentColor;
      clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
      animation: nds-twinkle 3s ease-in-out infinite;
    }

    @keyframes nds-live {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }

    @keyframes nds-dot {
      0%, 100% { opacity: 1; }
      40% { opacity: 0.3; }
    }

    @keyframes nds-twinkle {
      0%, 100% { opacity: 0; transform: scale(0.5); }
      50% { opacity: 1; transform: scale(1); }
    }

    @media (max-width: 767px) {
      #${ROOT_ID} .nds-purchase-stack {
        right: 12px;
        bottom: 12px;
        gap: 8px;
      }

      #${ROOT_ID} .nds-pass {
        width: 184px;
        padding: 4px;
      }

      #${ROOT_ID} .nds-pass-media {
        display: none;
      }

      #${ROOT_ID} .nds-pass-sub {
        display: none;
      }

      #${ROOT_ID} .nds-pass-copy {
        padding: 0 10px 8px;
      }

      #${ROOT_ID} .nds-pass-headline {
        font-size: 12px;
      }

      #${ROOT_ID} .nds-pass-cta {
        margin-top: 0;
      }

      #${ROOT_ID} .nds-pass-label {
        height: 36px;
        padding: 0 10px;
        font-size: 12px;
      }

      #${ROOT_ID} .nds-pass-live {
        display: none;
      }

      #${ROOT_ID} .nds-pass-amount {
        padding-left: 6px;
      }

      #${ROOT_ID} .nds-pass-icon {
        width: 36px;
        height: 36px;
      }

      #${ROOT_ID} .nds-purchase {
        padding: 6px 6px 6px 16px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #${ROOT_ID} .nds-pass,
      #${ROOT_ID} .nds-pass-label,
      #${ROOT_ID} .nds-pass-icon,
      #${ROOT_ID} .nds-pass-live,
      #${ROOT_ID} .nds-star,
      #${ROOT_ID} .nds-pass-icon circle {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms;
      }
      #${ROOT_ID} .nds-pass:hover {
        transform: none;
      }
    }

    #${ROOT_ID} .nds-purchase {
      display: inline-flex;
      font-family: Inter, Arial, sans-serif;
      align-items: center;
      gap: 8px;
      border-radius: 999px;
      background: #87E64B;
      padding: 8px 8px 8px 20px;
      text-decoration: none;
      transition:
        background-color 0.3s ease,
        box-shadow 0.3s ease,
        transform 0.3s ease;
    }

    #${ROOT_ID} .nds-purchase-label {
      color: #050816;
      font-size: 14px;
      font-weight: 400;
      line-height: 150%;
      white-space: nowrap;
      transition: color 0.3s ease;
    }

    #${ROOT_ID} .nds-purchase-icon {
      display: inline-flex;
      width: 24px;
      height: 24px;
      margin: 0;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    #${ROOT_ID} .nds-purchase-icon img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `;

  const markup = `
    <button id="nds-open" class="nds-trigger" aria-label="Open demo showcase">
      <span>
        <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
          <path d="M10 44C4.47715 44 0 39.5228 0 34L0 0L44 0L44 44L10 44Z" fill="#1A1A1C" fill-opacity="0.1" />
          <path d="M16.1728 24.1932L14 21.9995L16.1728 19.8059L18.3456 21.9995L16.1728 24.1932Z" fill="#F5F5F7" />
          <path d="M23.2157 12.6936L25.3886 10.5L27.5614 12.6936L25.3886 14.8873L23.2157 12.6936Z" fill="#F5F5F7" />
          <path d="M19.2456 27.2955L17.0728 25.1018L19.2456 22.9082L21.4184 25.1018L19.2456 27.2955Z" fill="#F5F5F7" />
          <path d="M20.1429 15.7959L22.3157 13.6023L24.4885 15.7959L22.3157 17.9895L20.1429 15.7959Z" fill="#F5F5F7" />
          <path d="M22.3184 30.3977L20.1456 28.2041L22.3184 26.0105L24.4912 28.2041L22.3184 30.3977Z" fill="#F5F5F7" />
          <path d="M17.0701 18.8982L19.2429 16.7045L21.4157 18.8982L19.2429 21.0918L17.0701 18.8982Z" fill="#F5F5F7" />
          <path d="M25.3912 33.5L23.2184 31.3064L25.3912 29.1127L27.564 31.3064L25.3912 33.5Z" fill="#F5F5F7" />
          <path d="M20.1429 22.0005L22.3157 19.8068L24.4885 22.0005L22.3157 24.1941L20.1429 22.0005Z" fill="#F5F5F7" />
          <path d="M25.6544 22.0005L27.8272 19.8068L30 22.0005L27.8272 24.1941L25.6544 22.0005Z" fill="#F5F5F7" />
        </svg>
      </span>
      <span class="nds-trigger-text">
        <span class="nds-count">43</span>+ Pre built demos
      </span>
    </button>

    <div class="nds-purchase-stack">
    <a
      href="https://www.pixels71.com/"
      target="_blank"
      rel="noreferrer"
      class="nds-pass"
      aria-label="Get the Pixels71 All-Access Pass, $59 once"
    >
      <figure class="nds-pass-media">
        <video class="nds-pass-video" muted loop autoplay playsinline preload="metadata" aria-hidden="true"></video>
        <span class="nds-pass-copy">
          <span class="nds-pass-headline">Pay once. Own it for life.</span>
          <span class="nds-pass-sub">All templates + every new tool, forever.</span>
        </span>
      </figure>
      <span class="nds-pass-cta">
        <span class="nds-star" aria-hidden="true" style="top:-5px;left:-5px;width:10px;height:10px;color:#87f46c"></span>
        <span class="nds-star" aria-hidden="true" style="top:-7px;right:-5px;width:12px;height:12px;color:#f0f1ef;animation-delay:1s"></span>
        <span class="nds-star" aria-hidden="true" style="bottom:-5px;left:50%;width:8px;height:8px;color:#87f46c;animation-delay:2s"></span>
        <span class="nds-pass-label"><span class="nds-pass-live" aria-hidden="true"></span>All-Access Pass<span class="nds-pass-amount">$99</span></span>
        <span class="nds-pass-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="14" height="14" focusable="false"><circle r="1" cx="10" cy="1" style="--i:0"/><circle r="1" cx="13" cy="4" style="--i:1"/><circle r="1" cx="16" cy="7" style="--i:2"/><circle r="1" cx="1" cy="10" style="--i:3"/><circle r="1" cx="4" cy="10" style="--i:4"/><circle r="1" cx="7" cy="10" style="--i:5"/><circle r="1" cx="10" cy="10" style="--i:6"/><circle r="1" cx="13" cy="10" style="--i:7"/><circle r="1" cx="16" cy="10" style="--i:8"/><circle r="1" cx="19" cy="10" style="--i:9"/><circle r="1" cx="16" cy="13" style="--i:10"/><circle r="1" cx="13" cy="16" style="--i:11"/><circle r="1" cx="10" cy="19" style="--i:12"/></svg>
        </span>
      </span>
    </a>

    <a
      href="#"
      target="_blank"
      rel="noreferrer"
      class="nds-purchase nds-purchase-themeforest"
    >
      <span class="nds-purchase-label">Purchase</span>
      <figure class="nds-purchase-icon">
        <img
          src="images/themeforest-logo.svg"
          alt="themeforest logo"
        />
      </figure>
    </a>
    </div>

    <div id="nds-modal" class="nds-modal nds-closed" aria-hidden="true" data-lenis-prevent="true">
      <button id="nds-close" class="nds-close" aria-label="Close demo showcase">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18" stroke="white"></path>
          <path d="m6 6 12 12" stroke="white"></path>
        </svg>
      </button>

      <div class="nds-overlay">
        <div class="nds-inner">
          <div class="nds-heading">
            <span class="nds-count">43</span>+ Pre-built websites
          </div>

          <div id="nds-list" class="nds-list"></div>
        </div>
      </div>
    </div>
  `;

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function buildCard(item, index, activeHref) {
    const href = item.url || item.href || "#";
    const title = escapeHtml(item.title || "Untitled Demo");
    const image = escapeHtml(item.image || "");
    const isActive = activeHref === href ? " nds-active" : "";
    const badge = item.newRelease
      ? `<span class="nds-badge">New</span>`
      : "";

    return `
      <div class="nds-item">
        <a target="_blank" href="${escapeHtml(href)}" data-card-index="${index}" class="nds-card${isActive}">
          <div class="nds-card-inner">
            <figure class="nds-figure">
              <img src="${image}" alt="${title}" class="nds-image" />
            </figure>
            <h2 class="nds-card-title">
              ${title}
              ${badge}
            </h2>
          </div>
        </a>
      </div>
    `;
  }

  function lockBodyScroll() {
    document.body.dataset.ndsOverflow = document.body.style.overflow || "";
    document.body.style.overflow = "hidden";
  }

  function unlockBodyScroll() {
    document.body.style.overflow = document.body.dataset.ndsOverflow || "";
    delete document.body.dataset.ndsOverflow;
  }

  function openModal(modal) {
    modal.classList.remove("nds-closed");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("nds-open");
        modal.setAttribute("aria-hidden", "false");
      });
    });
    lockBodyScroll();
  }

  function closeModal(modal) {
    modal.classList.remove("nds-open");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("nds-closed");
        modal.setAttribute("aria-hidden", "true");
      });
    });
    unlockBodyScroll();
  }

  function setCounts(root, count) {
    root.querySelectorAll(".nds-count").forEach((el) => {
      el.textContent = String(count);
    });
}

function getScriptParams() {
  let script = document.currentScript;
  if (!script) {
    const scripts = document.querySelectorAll('script[src*="nexsas-themelink.js"]');
    script = scripts[scripts.length - 1];
  }

  if (!script) return {};

  const url = new URL(script.src, globalThis.location.origin);
  const params = new URLSearchParams(url.search);

  return Object.fromEntries(params.entries());
}

  function getActiveHref(items, params) {
    const byHref = (it) => it && (it.url || it.href || "#");

    const savedHref = localStorage.getItem(STORAGE_KEY);
    const validSavedHref =
      savedHref && items.some((item) => byHref(item) === savedHref) ? savedHref : null;

    const activeItemId = params?.activeItemId == null ? "" : String(params.activeItemId);
    if (activeItemId) {
      const activeItem =
        items.find((item) => String(item.id ?? "") === activeItemId) ||
        items.find((item) => String(item.activeItemId ?? "") === activeItemId);

      const href = activeItem ? byHref(activeItem) : null;
      if (href) {
        localStorage.setItem(STORAGE_KEY, href);
        return href;
      }
    }

    const fallback = validSavedHref || byHref(items[0]) || null;
    if (fallback) localStorage.setItem(STORAGE_KEY, fallback);
    return fallback;
  }

  function renderCards(root, items, activeHref) {
    const list = root.querySelector("#nds-list");
    if (!list) return;

    list.innerHTML = items.map((item, index) => buildCard(item, index, activeHref)).join("");

    list.querySelectorAll(".nds-card").forEach((card) => {
      card.addEventListener("click", () => {
        const href = card.getAttribute("href");
        if (!href) return;

        localStorage.setItem(STORAGE_KEY, href);

        list.querySelectorAll(".nds-card").forEach((c) => {
          c.classList.remove("nds-active");
        });

        card.classList.add("nds-active");
      });
    });
  }

  function normalizeItems(data) {
    const arr =
      (Array.isArray(data) && data) ||
      (Array.isArray(data?.items) && data.items) ||
      (Array.isArray(data?.data) && data.data) ||
      (Array.isArray(data?.result) && data.result) ||
      [];

    return arr.map((item) => ({
      id: item?.id ?? item?.demoId ?? item?.activeItemId ?? null,
      title: item?.title,
      image: item?.image,
      newRelease: !!item?.newRelease,
      href: item?.url || item?.href || "#",
    }));
  }

  async function fetchShowcaseItems(apiUrl) {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch showcase data");
    }

    const data = await response.json();
    return normalizeItems(data);
  }

  function mountWidget() {
    const root = document.createElement("div");
    root.id = ROOT_ID;

    const style = document.createElement("style");
    style.textContent = styles;

    root.innerHTML = markup;
    root.prepend(style);

    document.body.appendChild(root);
    return root;
  }

  async function init() {
    const params = getScriptParams();
    const techKey = (params.tech || "nextjs").toString().toLowerCase();
    const showcase = !noShowcase.has(techKey);
    const apiUrl = tech[techKey] || tech.nextjs;
    const purchaseHref = purchaseByTech[techKey] || purchaseByTech.nextjs;

    try {
      const items = showcase ? await fetchShowcaseItems(apiUrl) : [];
      if (showcase && !items.length) return;

      const root = mountWidget();
      const modal = root.querySelector("#nds-modal");
      const openBtn = root.querySelector("#nds-open");
      const closeBtn = root.querySelector("#nds-close");
      const purchaseLink = root.querySelector(".nds-purchase-themeforest");

      if (!showcase) {
        openBtn?.remove();
        modal?.remove();
      } else if (!modal || !openBtn || !closeBtn) {
        return;
      }

      const passVideo = root.querySelector(".nds-pass-video");
      const vimeo = vimeoSrc(params.vimeo || PASS_VIMEO);
      if (passVideo && vimeo) {
        const frame = document.createElement("iframe");
        frame.className = "nds-pass-video nds-pass-frame";
        frame.src = vimeo;
        frame.title = "Pixels71 All-Access Pass preview";
        frame.loading = "lazy";
        frame.allow = "autoplay; fullscreen; picture-in-picture";
        frame.setAttribute("tabindex", "-1");
        frame.setAttribute("aria-hidden", "true");
        passVideo.replaceWith(frame);
      } else if (passVideo) {
        // Video sits next to this script; override with ?video=<url> if hosted elsewhere.
        const scriptEl = document.querySelector('script[src*="nexsas-themelink.js"]');
        const base = SCRIPT_SRC || scriptEl?.src || globalThis.location.href;
        passVideo.src = params.video || PASS_VIDEO_URL || new URL("pixels71.mp4", base).href;
        passVideo.muted = true;
        if (globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
          passVideo.removeAttribute("autoplay");
        } else {
          passVideo.play?.().catch(() => {});
        }
      }

      if (purchaseLink && purchaseHref) {
        purchaseLink.setAttribute("href", purchaseHref);
      }

      if (showcase) {
        openBtn.addEventListener("click", () => openModal(modal));
        closeBtn.addEventListener("click", () => closeModal(modal));

        const activeHref = getActiveHref(items, params);
        setCounts(root, items.length);
        renderCards(root, items, activeHref);
      }
    } catch {
     
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();