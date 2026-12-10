<?php
/**
 * Title: Site Header
 * Slug: mt5wl/header
 * Block Types: core/template-part/header
 * Inserter: no
 */
?>
<!-- wp:html -->
<a
      href="#main-content"
      class="sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:m-0 focus:h-auto focus:w-auto focus:overflow-visible focus:[clip-path:none] focus:whitespace-normal focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-secondary"
      >Skip to content</a
    >
    <header>
    <div
      data-header-bar
      class="lp:max-w-[1290px]! fixed left-1/2 z-50 mx-auto w-full max-w-[350px] -translate-x-1/2 transition-all duration-500 ease-in-out min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] top-5"
    >
      <div
        class="flex w-full items-center justify-between rounded-full bg-white px-2.5 py-2.5 backdrop-blur-[25px] xl:py-0"
        data-ns-animate="true"
      >
        <div>
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" 
            ><figure class="hidden lg:block">
              <img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/brand/logo-dark.webp' ) ); ?>" alt="MT5 White Label" width="200" height="58" decoding="async" />
            </figure>
            <figure class="block max-w-[44px] lg:hidden">
              <img
                class="block w-full"
                src="<?php echo esc_url( get_theme_file_uri( 'assets/images/brand/logo-mark-dark.webp' ) ); ?>"
                alt="MT5 White Label"
                width="44"
                height="44"
                decoding="async"
              /></figure
          ></a>
        </div>
        <nav class="hidden items-center xl:flex" aria-label="Primary">
          <ul class="flex items-center">
            <li class="py-2.5">
    <a
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 aria-[current=page]:border-stroke-2 aria-[current=page]:text-secondary"
      
      href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>"
      ><span>About Us</span></a
    >
  </li><li data-menu="platforms-mega-menu" class="group/nav py-2.5">
    <button
      type="button"
      
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 cursor-pointer data-current:border-stroke-2 data-current:text-secondary"
      aria-expanded="false"
      aria-controls="platforms-mega-menu"
    >
      <span>Platforms</span
      ><span
        class="block origin-center translate-y-px transition-[rotate] duration-300 ease-[ease] group-hover/nav:rotate-180 group-focus-within/nav:rotate-180 group-data-open/nav:rotate-180"
        aria-hidden="true"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="size-4 stroke-current stroke-[1.5]"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg
      ></span>
    </button>
    <div
      class="pointer-events-none absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0 transition-opacity duration-300 ease-[ease] group-data-open/nav:pointer-events-auto group-data-open/nav:opacity-100"
      aria-hidden="true"
    ></div>
    <div
      id="platforms-mega-menu"
      class="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-3 w-4/5 -translate-x-1/2 translate-y-2.5 cursor-auto rounded-[20px] border border-stroke-1 bg-white p-5 opacity-0 shadow-lg max-xl:hidden! data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:animate-menu-in data-open:opacity-100"
    >
      <div class="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        <ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/mt5-white-label/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M9 5v4"></path><rect height="6" rx="1" width="4" x="7" y="9"></rect><path d="M9 15v2"></path><path d="M17 3v2"></path><rect height="8" rx="1" width="4" x="15" y="5"></rect><path d="M17 13v3"></path><path d="M3 3v16a2 2 0 0 0 2 2h16"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">MT5 White Label</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Branded MetaTrader 5 brokerage</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/mt4-white-label/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">MT4 White Label</p>
        <p class="text-tagline-3 font-normal text-secondary/60">MetaTrader 4 under your brand</p>
      </div></a
    >
  </li>
            </ul><ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/mt5-grey-label/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="m10.852 14.772-.383.923"></path><path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923"></path><path d="m13.148 9.228.383-.923"></path><path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544"></path><path d="m14.772 10.852.923-.383"></path><path d="m14.772 13.148.923.383"></path><path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"></path><path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5"></path><path d="M6 18h.01"></path><path d="M6 6h.01"></path><path d="m9.228 10.852-.923-.383"></path><path d="m9.228 13.148-.923.383"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">MT5 Grey Label</p>
        <p class="text-tagline-3 font-normal text-secondary/60">More control than a white label</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/mt4-grey-label/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 16h.01"></path><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path><path d="M21.946 12.013H2.054"></path><path d="M6 16h.01"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">MT4 Grey Label</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Your own dedicated MT4 server</p>
      </div></a
    >
  </li>
            </ul>
        <a
    class="group flex w-full min-w-0 flex-1 self-stretch rounded-[14px]"
    
    href="<?php echo esc_url( home_url( '/mt5-white-label/' ) ); ?>"
    ><figure class="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src="<?php echo esc_url( get_theme_file_uri( 'assets/images/banners/menu-platforms.webp' ) ); ?>"
        alt=""
        width="720"
        height="720"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true"></div>
      <figcaption
        class="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5"
      >
        <p class="text-heading-6 font-medium text-white">MT5 White Label</p>
        <p class="max-w-65 text-tagline-3 font-normal text-white/70">Launch your own branded MetaTrader 5 brokerage in weeks.</p>
      </figcaption>
    </figure></a
  >
      </div>
    </div>
  </li><li data-menu="solutions-mega-menu" class="group/nav py-2.5">
    <button
      type="button"
      
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 cursor-pointer data-current:border-stroke-2 data-current:text-secondary"
      aria-expanded="false"
      aria-controls="solutions-mega-menu"
    >
      <span>Solutions</span
      ><span
        class="block origin-center translate-y-px transition-[rotate] duration-300 ease-[ease] group-hover/nav:rotate-180 group-focus-within/nav:rotate-180 group-data-open/nav:rotate-180"
        aria-hidden="true"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="size-4 stroke-current stroke-[1.5]"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg
      ></span>
    </button>
    <div
      class="pointer-events-none absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0 transition-opacity duration-300 ease-[ease] group-data-open/nav:pointer-events-auto group-data-open/nav:opacity-100"
      aria-hidden="true"
    ></div>
    <div
      id="solutions-mega-menu"
      class="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-3 w-4/5 -translate-x-1/2 translate-y-2.5 cursor-auto rounded-[20px] border border-stroke-1 bg-white p-5 opacity-0 shadow-lg max-xl:hidden! data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:animate-menu-in data-open:opacity-100"
    >
      <div class="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        <ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/forex-crm/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M18 21a8 8 0 0 0-16 0"></path><circle cx="10" cy="8" r="5"></circle><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Forex CRM</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Clients, IBs and payments</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/forex-liquidity-bridge/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"></path><path d="M17 21v-2"></path><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"></path><path d="M21 21v-2"></path><path d="M3 5V3"></path><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"></path><path d="M7 5V3"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Forex Liquidity &amp; Bridge</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Bridge to your MT4/MT5 server</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/liquidity-provider/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"></path><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Liquidity Provider</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Institutional-grade pricing</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/mobile-trading-app/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><rect height="20" rx="2" ry="2" width="12" x="6" y="2"></rect><path d="M12 18h.01"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Mobile Trading App</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Branded iOS and Android app</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/web-trading-platform/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><rect height="14" rx="2" width="20" x="2" y="3"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Web Trading Platform</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Browser-based trading terminal</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/payment-gateway-integration/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><rect height="14" rx="2" width="20" x="2" y="5"></rect><line x1="2" x2="22" y1="10" y2="10"></line><path d="M6 14h2"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Payment Gateway Integration</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Deposits and withdrawals</p>
      </div></a
    >
  </li>
            </ul><ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/forex-psp/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"></path><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Forex PSP</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Payment providers for brokers</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/forex-hosting/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14a9 3 0 0 0 18 0V5"></path><path d="M3 12a9 3 0 0 0 18 0"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">FX Hosting</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Low-latency server hosting</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/pamm-mam/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"></path><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">PAMM &amp; MAM</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Traders manage investor funds</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/plugins/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Plugins</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Extra tools for MT4 and MT5</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/forex-signals/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M22 8c0-2.3-.8-4.3-2-6"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path><path d="M4 2C2.8 3.7 2 5.7 2 8"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Forex Signals</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Trade ideas and alerts</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/b-book/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 22V2"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">B-Book</p>
        <p class="text-tagline-3 font-normal text-secondary/60">In-house risk management</p>
      </div></a
    >
  </li>
            </ul>
        <a
    class="group flex w-full min-w-0 flex-1 self-stretch rounded-[14px]"
    
    href="<?php echo esc_url( home_url( '/forex-hosting/' ) ); ?>"
    ><figure class="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src="<?php echo esc_url( get_theme_file_uri( 'assets/images/banners/menu-solutions.webp' ) ); ?>"
        alt=""
        width="576"
        height="576"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true"></div>
      <figcaption
        class="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5"
      >
        <p class="text-heading-6 font-medium text-white">FX Hosting</p>
        <p class="max-w-65 text-tagline-3 font-normal text-white/70">Low-latency server hosting in leading financial data centres.</p>
      </figcaption>
    </figure></a
  >
      </div>
    </div>
  </li><li data-menu="formation-mega-menu" class="group/nav py-2.5">
    <button
      type="button"
      
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 cursor-pointer data-current:border-stroke-2 data-current:text-secondary"
      aria-expanded="false"
      aria-controls="formation-mega-menu"
    >
      <span>Company Formation</span
      ><span
        class="block origin-center translate-y-px transition-[rotate] duration-300 ease-[ease] group-hover/nav:rotate-180 group-focus-within/nav:rotate-180 group-data-open/nav:rotate-180"
        aria-hidden="true"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="size-4 stroke-current stroke-[1.5]"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg
      ></span>
    </button>
    <div
      class="pointer-events-none absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0 transition-opacity duration-300 ease-[ease] group-data-open/nav:pointer-events-auto group-data-open/nav:opacity-100"
      aria-hidden="true"
    ></div>
    <div
      id="formation-mega-menu"
      class="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-3 w-4/5 -translate-x-1/2 translate-y-2.5 cursor-auto rounded-[20px] border border-stroke-1 bg-white p-5 opacity-0 shadow-lg max-xl:hidden! data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:animate-menu-in data-open:opacity-100"
    >
      <div class="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        <ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-dubai-dfsa/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Dubai (DFSA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">DFSA licence in the DIFC</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-abu-dhabi-adgm/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Abu Dhabi (ADGM)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">FSRA licence in ADGM</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-mauritius-fsc/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Mauritius (FSC)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Investment dealer licence</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-seychelles-fsa/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Seychelles (FSA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Securities dealer licence</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-st-lucia-fsra/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">St. Lucia (FSRA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">International brokerage company</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-comoros-aofa/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Comoros (AOFA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Anjouan brokerage licence</p>
      </div></a
    >
  </li>
            </ul><ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-malaysia-lfsa/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Malaysia (LFSA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Labuan money broking licence</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-uk-fca/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">UK (FCA)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">FCA authorisation</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-cyprus-cysec/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Cyprus (CySEC)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">EU-regulated CySEC licence</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-australia-asic/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Australia (ASIC)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">AFS licence from ASIC</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-belize-ifsc/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Belize (FSC)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Financial Services Commission</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-formation-vanuatu-vfsc/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Vanuatu (VFSC)</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Financial dealers licence</p>
      </div></a
    >
  </li>
            </ul>
        <a
    class="group flex w-full min-w-0 flex-1 self-stretch rounded-[14px]"
    
    href="<?php echo esc_url( home_url( '/full-license-acquisition/' ) ); ?>"
    ><figure class="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src="<?php echo esc_url( get_theme_file_uri( 'assets/images/banners/menu-formation.webp' ) ); ?>"
        alt=""
        width="600"
        height="600"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true"></div>
      <figcaption
        class="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5"
      >
        <p class="text-heading-6 font-medium text-white">Full Licence Acquisition</p>
        <p class="max-w-65 text-tagline-3 font-normal text-white/70">From choosing the right jurisdiction to receiving your licence.</p>
      </figcaption>
    </figure></a
  >
      </div>
    </div>
  </li><li data-menu="services-mega-menu" class="group/nav py-2.5">
    <button
      type="button"
      
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 cursor-pointer data-current:border-stroke-2 data-current:text-secondary"
      aria-expanded="false"
      aria-controls="services-mega-menu"
    >
      <span>Services</span
      ><span
        class="block origin-center translate-y-px transition-[rotate] duration-300 ease-[ease] group-hover/nav:rotate-180 group-focus-within/nav:rotate-180 group-data-open/nav:rotate-180"
        aria-hidden="true"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="size-4 stroke-current stroke-[1.5]"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg
      ></span>
    </button>
    <div
      class="pointer-events-none absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0 transition-opacity duration-300 ease-[ease] group-data-open/nav:pointer-events-auto group-data-open/nav:opacity-100"
      aria-hidden="true"
    ></div>
    <div
      id="services-mega-menu"
      class="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-3 w-4/5 -translate-x-1/2 translate-y-2.5 cursor-auto rounded-[20px] border border-stroke-1 bg-white p-5 opacity-0 shadow-lg max-xl:hidden! data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:animate-menu-in data-open:opacity-100"
    >
      <div class="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        <ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/services/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><rect height="7" rx="1" width="7" x="3" y="3"></rect><rect height="7" rx="1" width="7" x="14" y="3"></rect><rect height="7" rx="1" width="7" x="14" y="14"></rect><rect height="7" rx="1" width="7" x="3" y="14"></rect></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">All Services</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Services for forex brokers</p>
      </div></a
    >
  </li><li class="px-3 pt-1.5 pb-1">
      <p class="text-tagline-3 font-normal text-secondary/60 uppercase">Licensing &amp; Support</p>
    </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/full-license-acquisition/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"></path><circle cx="6" cy="14" r="3"></circle></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Full Licence Acquisition</p>
        <p class="text-tagline-3 font-normal text-secondary/60">From jurisdiction to licence</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/advisory-consultation/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Advisory &amp; Consultation</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Licensing, models and growth</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/license-renewal-maintenance/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Licence Renewal &amp; Maintenance</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Ongoing compliance support</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/broker-client-support/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"></path><path d="M21 16v2a4 4 0 0 1-4 4h-5"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Broker Client Support</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Multilingual support agents</p>
      </div></a
    >
  </li>
            </ul><ul class="w-full shrink-0 space-y-1 lg:w-60">
              <li class="px-3 pt-1.5 pb-1">
      <p class="text-tagline-3 font-normal text-secondary/60 uppercase">Marketing</p>
    </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/website-development/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Website Development</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Fast, secure broker websites</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/company-logo-design/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"></path><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z"></path><path d="m3 3 6.586 6.586"></path><circle cx="11" cy="11" r="2"></circle></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Logo Design</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Logos and brand identity</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/website-seo/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Website SEO</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Get found by traders</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/social-media-management/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Social Media Management</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Compliant social media</p>
      </div></a
    >
  </li><li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      
      href="<?php echo esc_url( home_url( '/digital-marketing/' ) ); ?>"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[17px] stroke-secondary" aria-hidden="true"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"></path><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"></path><path d="M8 6v8"></path></svg>
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">Digital Marketing</p>
        <p class="text-tagline-3 font-normal text-secondary/60">Data-driven ad campaigns</p>
      </div></a
    >
  </li>
            </ul>
        <a
    class="group flex w-full min-w-0 flex-1 self-stretch rounded-[14px]"
    
    href="<?php echo esc_url( home_url( '/advisory-consultation/' ) ); ?>"
    ><figure class="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src="<?php echo esc_url( get_theme_file_uri( 'assets/images/banners/menu-services.webp' ) ); ?>"
        alt=""
        width="720"
        height="720"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true"></div>
      <figcaption
        class="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5"
      >
        <p class="text-heading-6 font-medium text-white">Advisory &amp; Consultation</p>
        <p class="max-w-65 text-tagline-3 font-normal text-white/70">Practical advice from people who work in the industry.</p>
      </figcaption>
    </figure></a
  >
      </div>
    </div>
  </li><li class="py-2.5">
    <a
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 aria-[current=page]:border-stroke-2 aria-[current=page]:text-secondary"
      
      href="<?php echo esc_url( home_url( '/packages/' ) ); ?>"
      ><span>Packages</span></a
    >
  </li><li class="py-2.5">
    <a
      class="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4 aria-[current=page]:border-stroke-2 aria-[current=page]:text-secondary"
      
      href="<?php echo esc_url( home_url( '/blog/' ) ); ?>"
      ><span>Blog</span></a
    >
  </li>
          </ul>
        </nav>
        <div class="hidden items-center justify-center xl:flex">
          <a class="inline-flex shrink-0 outline-none" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"
    ><span class="group bg-background-15 text-ns-green ease-expand-in in-focus-visible:ring-ns-green relative inline-flex h-12 origin-center cursor-pointer items-center overflow-hidden rounded-full p-1 shadow-[0_1px_1px_rgba(16,24,40,0.16)] transition-[scale] duration-[280ms] outline-none select-none in-focus-visible:ring-2 not-disabled:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100" data-btn-icon-slide="true" data-icon-state="idle">
      <span class="bg-ns-green text-background-15 ease-expand-in absolute inset-y-1 left-1 z-10 w-13 overflow-hidden rounded-full shadow-[0_53px_15px_0_rgba(0,1,15,0),0_34px_14px_0_rgba(0,1,15,0.03),0_19px_11px_0_rgba(0,1,15,0.09),0_8px_8px_0_rgba(0,1,15,0.15),0_2px_5px_0_rgba(0,1,15,0.18)] transition-[width,left] duration-[500ms] group-data-[icon-state=expand]:w-[calc(100%-8px)] group-data-[icon-state=expand]:duration-[640ms] group-data-[icon-state=park]:left-[calc(100%-3.25rem-0.25rem)] motion-reduce:transition-none"
      ><span
        aria-hidden="true"
        class="absolute inset-0 grid place-items-center opacity-100 transition-opacity duration-[260ms] ease-expand-in motion-reduce:transition-none group-data-[icon-state=expand]:opacity-0"
        ><svg class="size-6 fill-background-15" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
        </svg></span
      ><span aria-hidden="true" class="absolute inset-0 flex items-center justify-around px-3"
        ><span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[40ms]"
    ><svg class="size-full fill-background-15" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
    </svg></span
  ><span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[65ms]"
    ><svg class="size-full fill-background-15 opacity-80" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
    </svg></span
  ><span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[90ms]"
    ><svg class="size-full fill-background-15 opacity-60" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
    </svg></span
  ><span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[115ms]"
    ><svg class="size-full fill-background-15 opacity-40" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
    </svg></span
  ><span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[140ms]"
    ><svg class="size-full fill-background-15 opacity-20" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5H10V7H8V5Z"></path><path d="M11 8H13V10H11V8Z"></path><path d="M14 11H16V13H14V11Z"></path><path d="M11 14H13V16H11V14Z"></path><path d="M8 17H10V19H8V17Z"></path>
    </svg></span
  ></span
      ></span
    ><span class="font-inter-tight text-tagline-1 ease-expand-in relative z-20 mr-3 ml-15 origin-center scale-100 font-normal whitespace-nowrap transition-[scale,opacity,margin] duration-[500ms] group-data-[icon-state=expand]:scale-90 group-data-[icon-state=expand]:opacity-0 group-data-[icon-state=expand]:duration-[640ms] group-data-[icon-state=park]:mr-15 group-data-[icon-state=park]:ml-3 motion-reduce:!scale-100 motion-reduce:transition-none">Contact Us</span>
    </span></a
  >
        </div>
        <div class="block xl:hidden">
          <button
            data-mobile-nav-open
            type="button"
            class="bg-background-4 flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full"
            aria-label="Open menu"
          >
            <span class="bg-stroke-9 block h-0.5 w-6"></span><span class="bg-stroke-9 block h-0.5 w-6"></span
            ><span class="bg-stroke-9 block h-0.5 w-6"></span>
          </button>
        </div>
      </div>
    </div>
  </header> <button
      data-mobile-nav-backdrop
      type="button"
      class="fixed inset-0 z-60 bg-secondary/40 opacity-0 xl:hidden pointer-events-none transition-opacity duration-450 ease-[ease] data-open:pointer-events-auto data-open:opacity-100"
      aria-label="Close menu"
      tabindex="-1"
    ></button>
    <aside
      id="mobile-nav-sidebar"
      class="fixed top-0 left-0 z-70 flex h-dvh w-full flex-col overflow-hidden bg-white shadow-xl md:w-[min(100vw,22rem)] xl:hidden pointer-events-none invisible -translate-x-full transition-[translate,visibility] duration-750 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
      aria-hidden="true"
    >
      <div class="flex min-h-0 flex-1 flex-col" data-mobile-root="true">
        <div class="flex items-center justify-between border-b border-stroke-1 bg-white px-7 py-5">
          <a class="block w-full max-w-[44px]"  href="<?php echo esc_url( home_url( '/' ) ); ?>"
            ><img
              class="size-full object-cover"
              src="<?php echo esc_url( get_theme_file_uri( 'assets/images/brand/logo-mark-dark.webp' ) ); ?>"
              alt="MT5 White Label"
              width="44"
              height="44"
              decoding="async" /></a
          ><button
            data-mobile-nav-close
            type="button"
            class="flex size-9 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="size-5 stroke-current">
              <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
        </div>
        <nav class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-7" aria-label="Mobile">
          <ul class="space-y-6">
            <li>
      <a
        class="block text-heading-6 text-secondary transition-colors"
        
        href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>"
        >About Us</a
      >
    </li><li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
      data-mega="platforms"
      aria-expanded="false"
    >
      Platforms<svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        class="size-4.5 shrink-0 stroke-secondary"
      >
        <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </button>
  </li><li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
      data-mega="solutions"
      aria-expanded="false"
    >
      Solutions<svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        class="size-4.5 shrink-0 stroke-secondary"
      >
        <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </button>
  </li><li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
      data-mega="formation"
      aria-expanded="false"
    >
      Company Formation<svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        class="size-4.5 shrink-0 stroke-secondary"
      >
        <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </button>
  </li><li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
      data-mega="services"
      aria-expanded="false"
    >
      Services<svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        class="size-4.5 shrink-0 stroke-secondary"
      >
        <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </button>
  </li><li>
      <a
        class="block text-heading-6 text-secondary transition-colors"
        
        href="<?php echo esc_url( home_url( '/packages/' ) ); ?>"
        >Packages</a
      >
    </li><li>
      <a
        class="block text-heading-6 text-secondary transition-colors"
        
        href="<?php echo esc_url( home_url( '/blog/' ) ); ?>"
        >Blog</a
      >
    </li><li>
      <a
        class="block text-heading-6 text-secondary transition-colors"
        
        href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"
        >Contact Us</a
      >
    </li>
          </ul>
        </nav>
      </div>
      <div
    class="absolute inset-0 z-10 flex flex-col bg-white pointer-events-none invisible translate-x-full transition-[translate,visibility] duration-650 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
    data-panel="platforms"
  >
    <div class="flex items-center gap-2 border-b border-stroke-1 bg-white px-4 py-4">
      <button
        data-mobile-nav-back
        type="button"
        class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
        aria-label="Back to menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          class="size-5 rotate-180 stroke-current"
        >
          <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
      <p class="min-w-0 flex-1 truncate text-base font-semibold text-secondary">Platforms</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
      <ul class="space-y-1">
        <li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/mt5-white-label/' ) ); ?>"
                  >MT5 White Label</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/mt4-white-label/' ) ); ?>"
                  >MT4 White Label</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/mt5-grey-label/' ) ); ?>"
                  >MT5 Grey Label</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/mt4-grey-label/' ) ); ?>"
                  >MT4 Grey Label</a
                >
              </li>
      </ul>
    </div>
  </div><div
    class="absolute inset-0 z-10 flex flex-col bg-white pointer-events-none invisible translate-x-full transition-[translate,visibility] duration-650 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
    data-panel="solutions"
  >
    <div class="flex items-center gap-2 border-b border-stroke-1 bg-white px-4 py-4">
      <button
        data-mobile-nav-back
        type="button"
        class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
        aria-label="Back to menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          class="size-5 rotate-180 stroke-current"
        >
          <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
      <p class="min-w-0 flex-1 truncate text-base font-semibold text-secondary">Solutions</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
      <ul class="space-y-1">
        <li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/forex-crm/' ) ); ?>"
                  >Forex CRM</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/forex-liquidity-bridge/' ) ); ?>"
                  >Forex Liquidity &amp; Bridge</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/liquidity-provider/' ) ); ?>"
                  >Liquidity Provider</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/mobile-trading-app/' ) ); ?>"
                  >Mobile Trading App</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/web-trading-platform/' ) ); ?>"
                  >Web Trading Platform</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/payment-gateway-integration/' ) ); ?>"
                  >Payment Gateway Integration</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/forex-psp/' ) ); ?>"
                  >Forex PSP</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/forex-hosting/' ) ); ?>"
                  >FX Hosting</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/pamm-mam/' ) ); ?>"
                  >PAMM &amp; MAM</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/plugins/' ) ); ?>"
                  >Plugins</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/forex-signals/' ) ); ?>"
                  >Forex Signals</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/b-book/' ) ); ?>"
                  >B-Book</a
                >
              </li>
      </ul>
    </div>
  </div><div
    class="absolute inset-0 z-10 flex flex-col bg-white pointer-events-none invisible translate-x-full transition-[translate,visibility] duration-650 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
    data-panel="formation"
  >
    <div class="flex items-center gap-2 border-b border-stroke-1 bg-white px-4 py-4">
      <button
        data-mobile-nav-back
        type="button"
        class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
        aria-label="Back to menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          class="size-5 rotate-180 stroke-current"
        >
          <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
      <p class="min-w-0 flex-1 truncate text-base font-semibold text-secondary">Company Formation</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
      <ul class="space-y-1">
        <li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-dubai-dfsa/' ) ); ?>"
                  >Dubai (DFSA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-abu-dhabi-adgm/' ) ); ?>"
                  >Abu Dhabi (ADGM)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-mauritius-fsc/' ) ); ?>"
                  >Mauritius (FSC)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-seychelles-fsa/' ) ); ?>"
                  >Seychelles (FSA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-st-lucia-fsra/' ) ); ?>"
                  >St. Lucia (FSRA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-comoros-aofa/' ) ); ?>"
                  >Comoros (AOFA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-malaysia-lfsa/' ) ); ?>"
                  >Malaysia (LFSA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-uk-fca/' ) ); ?>"
                  >UK (FCA)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-cyprus-cysec/' ) ); ?>"
                  >Cyprus (CySEC)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-australia-asic/' ) ); ?>"
                  >Australia (ASIC)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-belize-ifsc/' ) ); ?>"
                  >Belize (FSC)</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-formation-vanuatu-vfsc/' ) ); ?>"
                  >Vanuatu (VFSC)</a
                >
              </li>
      </ul>
    </div>
  </div><div
    class="absolute inset-0 z-10 flex flex-col bg-white pointer-events-none invisible translate-x-full transition-[translate,visibility] duration-650 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
    data-panel="services"
  >
    <div class="flex items-center gap-2 border-b border-stroke-1 bg-white px-4 py-4">
      <button
        data-mobile-nav-back
        type="button"
        class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
        aria-label="Back to menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          class="size-5 rotate-180 stroke-current"
        >
          <path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
      <p class="min-w-0 flex-1 truncate text-base font-semibold text-secondary">Services</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
      <ul class="space-y-1">
        <li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/services/' ) ); ?>"
                  >All Services</a
                >
              </li><li class="px-4 py-1.5">
                <p class="text-tagline-3 text-secondary/60 uppercase">Licensing &amp; Support</p>
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/full-license-acquisition/' ) ); ?>"
                  >Full Licence Acquisition</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/advisory-consultation/' ) ); ?>"
                  >Advisory &amp; Consultation</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/license-renewal-maintenance/' ) ); ?>"
                  >Licence Renewal &amp; Maintenance</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/broker-client-support/' ) ); ?>"
                  >Broker Client Support</a
                >
              </li><li class="px-4 py-1.5">
                <p class="text-tagline-3 text-secondary/60 uppercase">Marketing</p>
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/website-development/' ) ); ?>"
                  >Website Development</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/company-logo-design/' ) ); ?>"
                  >Logo Design</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/website-seo/' ) ); ?>"
                  >Website SEO</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/social-media-management/' ) ); ?>"
                  >Social Media Management</a
                >
              </li><li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  
                  href="<?php echo esc_url( home_url( '/digital-marketing/' ) ); ?>"
                  >Digital Marketing</a
                >
              </li>
      </ul>
    </div>
  </div>
    </aside>
<!-- /wp:html -->
