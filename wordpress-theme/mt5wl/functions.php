<?php
/**
 * MT5 White Label theme functions and definitions.
 *
 * @package mt5wl
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'mt5wl_setup' ) ) {
	/**
	 * Sets up theme defaults and registers support for WordPress features.
	 */
	function mt5wl_setup() {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'wp-block-styles' );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'editor-styles' );
		add_editor_style( 'assets/css/style.css' );
	}
}
add_action( 'after_setup_theme', 'mt5wl_setup' );

/**
 * Adds Tailwind font and antialiasing classes to the body element.
 *
 * @param array $classes Existing body classes.
 * @return array
 */
function mt5wl_body_classes( $classes ) {
	$classes[] = 'font-inter-tight';
	$classes[] = 'antialiased';
	return $classes;
}
add_filter( 'body_class', 'mt5wl_body_classes' );

/**
 * Outputs early JS class and font preload in <head> before stylesheets render.
 */
function mt5wl_head_meta() {
	$font_url = get_theme_file_uri( 'assets/fonts/ab57efd000576a30-s.p.3fofz6dws3mg0.woff2' );
	$icon_url = get_theme_file_uri( 'assets/images/brand/logo-mark-dark.webp' );
	echo '<meta name="theme-color" content="#045f64" />' . "\n";
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . esc_url( $icon_url ) . '" type="image/webp" sizes="any" />' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( $icon_url ) . '" sizes="180x180" />' . "\n";
	}
	echo '<link rel="preload" href="' . esc_url( $font_url ) . '" as="font" type="font/woff2" crossorigin="" />' . "\n";
	echo "<script>document.documentElement.classList.add('mt5wl-js');</script>\n";
}
add_action( 'wp_head', 'mt5wl_head_meta', 1 );

/**
 * Enqueues compiled Tailwind stylesheet and theme interaction script.
 */
function mt5wl_enqueue_assets() {
	$css_path = get_theme_file_path( 'assets/css/style.css' );
	$js_path  = get_theme_file_path( 'assets/js/main.js' );

	wp_enqueue_style(
		'mt5wl-tailwind',
		get_theme_file_uri( 'assets/css/style.css' ),
		array(),
		file_exists( $css_path ) ? (string) filemtime( $css_path ) : wp_get_theme()->get( 'Version' )
	);

	wp_enqueue_style(
		'mt5wl-style',
		get_stylesheet_uri(),
		array( 'mt5wl-tailwind' ),
		wp_get_theme()->get( 'Version' )
	);

	wp_enqueue_script(
		'mt5wl-main',
		get_theme_file_uri( 'assets/js/main.js' ),
		array(),
		file_exists( $js_path ) ? (string) filemtime( $js_path ) : wp_get_theme()->get( 'Version' ),
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'mt5wl_enqueue_assets' );

/**
 * Registers custom block pattern categories for the theme.
 */
function mt5wl_register_pattern_categories() {
	register_block_pattern_category(
		'mt5wl-pages',
		array(
			'label' => __( 'MT5WL Full Pages', 'mt5wl' ),
		)
	);
	register_block_pattern_category(
		'mt5wl-sections',
		array(
			'label' => __( 'MT5WL Sections', 'mt5wl' ),
		)
	);
}
add_action( 'init', 'mt5wl_register_pattern_categories' );
