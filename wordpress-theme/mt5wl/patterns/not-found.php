<?php
/**
 * Title: 404 Not Found
 * Slug: mt5wl/not-found
 * Inserter: no
 */
?>
<!-- wp:html -->
<section aria-labelledby="not-found-heading" class="pt-36 pb-24 lg:pt-48 lg:pb-32">
  <div class="main-container">
    <div class="mx-auto max-w-2xl space-y-6 rounded-4xl bg-secondary px-8 py-14 text-center md:px-14" data-ns-animate="true">
      <span class="inline-block rounded-full border border-white/20 px-4 py-1.5 text-tagline-3 font-normal text-ns-green uppercase">
        Error 404
      </span>
      <h1 id="not-found-heading" class="text-heading-4 font-medium text-accent sm:text-heading-3 md:text-heading-2">
        Page Not Found
      </h1>
      <p class="text-tagline-1 text-accent/70">
        The page you requested may have moved or no longer exists. Return to the homepage or contact our team for assistance.
      </p>
      <div class="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
        <a
          href="<?php echo esc_url( home_url( '/' ) ); ?>"
          class="inline-flex h-12 items-center justify-center rounded-full bg-ns-green px-7 text-tagline-1 font-medium text-secondary transition-transform duration-300 hover:scale-[1.02]"
        >
          Back to Home
        </a>
        <a
          href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"
          class="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-tagline-1 font-medium text-secondary transition-transform duration-300 hover:scale-[1.02]"
        >
          Contact Us
        </a>
      </div>
    </div>
  </div>
</section>
<!-- /wp:html -->
