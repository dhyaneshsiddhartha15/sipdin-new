/** The PHP and the block editor script that go into every WordPress theme. The same for all websites. */

export const FUNCTIONS_PHP = String.raw`<?php
/**
 * Everything this theme does: styles, the setup page, website details, prices, enquiries and the blocks.
 * Made with the Sidpin Digital website builder.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function sidpin_site_json( $name ) {
	static $files = array();
	if ( ! isset( $files[ $name ] ) ) {
		$files[ $name ] = json_decode( (string) file_get_contents( get_template_directory() . '/parts/' . $name . '.json' ), true );
	}
	return $files[ $name ];
}

function sidpin_site_options() {
	return (array) get_option( 'sidpin_site_details', array() );
}

/* ---------- Looks ---------- */

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
		add_theme_support( 'editor-styles' );
		add_editor_style( 'site.css' );
		register_nav_menus( array( 'main' => 'Main menu' ) );
	}
);

add_action(
	'wp_enqueue_scripts',
	function () {
		$v = wp_get_theme()->get( 'Version' ) . '.' . filemtime( get_template_directory() . '/site.css' );
		wp_enqueue_style( 'sidpin-site', get_template_directory_uri() . '/site.css', array(), $v );
		wp_enqueue_script( 'sidpin-site', get_template_directory_uri() . '/site.js', array(), $v, true );
		wp_add_inline_script( 'sidpin-site', 'window.SITE_SAVE=' . wp_json_encode( array( 'url' => admin_url( 'admin-ajax.php' ), 'nonce' => '' ) ) . ';', 'before' );
	}
);

add_filter(
	'body_class',
	function ( $classes ) {
		$details   = sidpin_site_json( 'details' );
		$classes   = array_merge( $classes, explode( ' ', $details['classes'] ) );
		$plain_top = is_page() && '0' === get_post_meta( get_queried_object_id(), '_site_inner', true );
		if ( ! $plain_top ) {
			$classes[] = 'pg-in';
		}
		return $classes;
	}
);

/* The text is already written the way it should look. */
remove_filter( 'the_content', 'wptexturize' );

/* ---------- Links, details and prices ---------- */

function sidpin_site_link( $slug ) {
	$map = (array) get_option( 'sidpin_site_pages', array() );
	if ( 'home' === $slug || empty( $map[ $slug ] ) ) {
		return home_url( '/' );
	}
	$link = get_permalink( $map[ $slug ] );
	return $link ? $link : home_url( '/' );
}

/** Puts the real addresses in place of {{to:page}} and {{theme}}. */
function sidpin_site_fill( $html ) {
	$html = str_replace( '{{theme}}', get_template_directory_uri(), $html );
	return preg_replace_callback(
		'/\{\{to:([^}]+)\}\}/',
		function ( $m ) {
			return esc_url( sidpin_site_link( $m[1] ) );
		},
		$html
	);
}

function sidpin_site_digits( $phone ) {
	$digits = ltrim( preg_replace( '/\D/', '', $phone ), '0' );
	return 10 === strlen( $digits ) ? '91' . $digits : $digits;
}

function sidpin_site_rupees( $n ) {
	$n    = (string) round( (float) $n );
	$last = substr( $n, -3 );
	$rest = substr( $n, 0, -3 );
	return "\u{20B9}" . ( '' === $rest ? $last : preg_replace( '/\B(?=(\d\d)+$)/', ',', $rest ) . ',' . $last );
}

/** Phone, address and prices are changed in one place: Appearance, Website details. */
function sidpin_site_swap( $html ) {
	$now  = sidpin_site_options();
	$old  = sidpin_site_json( 'details' );
	$swap = array();
	if ( ! empty( $now['wa'] ) && $now['wa'] !== $old['wa'] ) {
		$swap[ 'wa.me/' . $old['waDigits'] ]          = 'wa.me/' . sidpin_site_digits( $now['wa'] );
		$swap[ '"wa":"' . $old['waDigits'] . '"' ] = '"wa":"' . sidpin_site_digits( $now['wa'] ) . '"';
	}
	if ( ! empty( $now['phone'] ) && $now['phone'] !== $old['phone'] ) {
		$swap[ 'tel:+' . $old['phoneDigits'] ] = 'tel:+' . sidpin_site_digits( $now['phone'] );
		$swap[ $old['phone'] ]                 = esc_html( $now['phone'] );
	}
	foreach ( array( 'email', 'address' ) as $key ) {
		if ( ! empty( $now[ $key ] ) && '' !== $old[ $key ] && $now[ $key ] !== $old[ $key ] ) {
			$swap[ esc_html( $old[ $key ] ) ]   = esc_html( $now[ $key ] );
			$swap[ rawurlencode( $old[ $key ] ) ] = rawurlencode( $now[ $key ] );
		}
	}
	if ( $swap ) {
		$html = strtr( $html, $swap );
	}
	foreach ( $old['items'] as $item ) {
		$id = $item['id'];
		if ( ! isset( $now['prices'][ $id ] ) || '' === $now['prices'][ $id ] || (string) $now['prices'][ $id ] === (string) $item['price'] ) {
			continue;
		}
		$price = (float) $now['prices'][ $id ];
		$q     = preg_quote( $id, '/' );
		$html  = preg_replace( '/(<span class="pr" data-pr="' . $q . '">)[^<]*(<\/span>)/', '\${1}' . sidpin_site_rupees( $price ) . '\${2}', $html );
		$html  = preg_replace( '/(data-add="' . $q . '"[^>]*data-price=")[^"]*"/', '\${1}' . $price . '"', $html );
		$html  = preg_replace( '/(data-p=")[^"]*("(?: data-it="' . $q . '"))/', '\${1}' . $price . '\${2}', $html );
	}
	return $html;
}
add_filter( 'the_content', 'sidpin_site_swap', 99 );

function sidpin_site_menu() {
	$locations = get_nav_menu_locations();
	$items     = empty( $locations['main'] ) ? array() : wp_get_nav_menu_items( $locations['main'] );
	$out       = '';
	foreach ( (array) $items as $item ) {
		$here = (int) $item->object_id === (int) get_queried_object_id() && 'post_type' === $item->type;
		$out .= '<a href="' . esc_url( $item->url ) . '"' . ( $item->target ? ' target="' . esc_attr( $item->target ) . '" rel="noopener"' : '' ) . ( $here ? ' aria-current="page"' : '' ) . '>' . esc_html( $item->title ) . '</a>';
	}
	return $out;
}

function sidpin_site_part( $name ) {
	$html = (string) file_get_contents( get_template_directory() . '/parts/' . $name . '.html' );
	$menu = sidpin_site_menu();
	$html = str_replace(
		array( '{{nav}}', '{{footnav}}', '{{year}}' ),
		array( $menu, '<li><a href="' . esc_url( home_url( '/' ) ) . '">Home</a></li>' . preg_replace( '/<a .*?<\/a>/', '<li>$0</li>', $menu ), gmdate( 'Y' ) ),
		$html
	);
	echo sidpin_site_swap( sidpin_site_fill( $html ) ); // phpcs:ignore -- The theme's own HTML.
}

/* ---------- For Google ---------- */

function sidpin_site_seo_plugin() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}

add_filter(
	'pre_get_document_title',
	function ( $title ) {
		$own = is_singular() ? get_post_meta( get_queried_object_id(), '_site_title', true ) : '';
		return $own && ! sidpin_site_seo_plugin() ? $own : $title;
	}
);

add_action(
	'wp_head',
	function () {
		$details = sidpin_site_json( 'details' );
		echo '<meta name="theme-color" content="' . esc_attr( $details['colour'] ) . '">' . "\n";
		if ( ! has_site_icon() ) {
			echo '<link rel="icon" href="' . esc_url( get_template_directory_uri() . '/favicon.svg' ) . '" type="image/svg+xml">' . "\n";
		}
		if ( is_singular() && ! sidpin_site_seo_plugin() ) {
			$about = get_post_meta( get_queried_object_id(), '_site_about', true );
			$about = $about ? $about : get_the_excerpt( get_queried_object_id() );
			echo '<meta name="description" content="' . esc_attr( wp_strip_all_tags( $about ) ) . '">' . "\n";
			$schema = get_post_meta( get_queried_object_id(), '_site_schema', true );
			if ( $schema ) {
				echo '<script type="application/ld+json">' . sidpin_site_swap( sidpin_site_fill( $schema ) ) . '</script>' . "\n"; // phpcs:ignore
			}
		}
		echo (string) file_get_contents( get_template_directory() . '/parts/trackers.html' ); // phpcs:ignore
	},
	2
);

/* ---------- Blocks ---------- */

add_action(
	'init',
	function () {
		$v = (string) filemtime( get_template_directory() . '/block.js' );
		wp_register_script( 'sidpin-site-block', get_template_directory_uri() . '/block.js', array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render', 'media-editor' ), $v, true );
		register_block_type(
			'site/section',
			array(
				'api_version'     => 3,
				'title'           => 'Website section',
				'editor_script'   => 'sidpin-site-block',
				'attributes'      => array( 'html' => array( 'type' => 'string', 'source' => 'raw' ) ),
				'supports'        => array( 'html' => false, 'className' => false, 'customClassName' => false ),
			)
		);
		register_block_type(
			'site/news',
			array(
				'api_version'     => 3,
				'title'           => 'Latest articles',
				'editor_script'   => 'sidpin-site-block',
				'render_callback' => 'sidpin_site_news',
				'supports'        => array( 'html' => false ),
				'attributes'      => array(
					'title'  => array( 'type' => 'string', 'default' => 'News' ),
					'text'   => array( 'type' => 'string', 'default' => '' ),
					'limit'  => array( 'type' => 'number', 'default' => 3 ),
					'bg'     => array( 'type' => 'string', 'default' => 'plain' ),
					'anchor' => array( 'type' => 'string', 'default' => '' ),
				),
			)
		);
		register_post_type(
			'site_enquiry',
			array(
				'labels'          => array( 'name' => 'Enquiries', 'singular_name' => 'Enquiry', 'edit_item' => 'Enquiry', 'not_found' => 'No enquiries yet.' ),
				'public'          => false,
				'show_ui'         => true,
				'menu_icon'       => 'dashicons-email-alt',
				'menu_position'   => 3,
				'supports'        => array( 'title', 'editor' ),
				'capability_type' => 'page',
				'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
				'map_meta_cap'    => true,
			)
		);
	}
);

function sidpin_site_card() {
	$url = esc_url( get_permalink() );
	echo '<article class="card post"><a class="ph" href="' . $url . '" tabindex="-1" aria-hidden="true">' . get_the_post_thumbnail( null, 'medium_large', array( 'class' => 'p' ) ) . '</a><div class="cb"><p class="meta"><span>' . esc_html( get_the_date( 'j F Y' ) ) . '</span></p><h3><a href="' . $url . '">' . esc_html( get_the_title() ) . '</a></h3><p class="sm">' . esc_html( wp_strip_all_tags( get_the_excerpt() ) ) . '</p></div></article>'; // phpcs:ignore
}

function sidpin_site_news( $a ) {
	$bg    = in_array( $a['bg'], array( 'plain', 'tint', 'dark', 'accent' ), true ) ? $a['bg'] : 'plain';
	$query = new WP_Query( array( 'post_type' => 'post', 'posts_per_page' => $a['limit'] ? (int) $a['limit'] : 60, 'ignore_sticky_posts' => true, 'no_found_rows' => true ) );
	ob_start();
	while ( $query->have_posts() ) {
		$query->the_post();
		sidpin_site_card();
	}
	wp_reset_postdata();
	return '<section' . ( $a['anchor'] ? ' id="' . esc_attr( $a['anchor'] ) . '"' : '' ) . ' class="s news bg-' . $bg . '"><div class="w"><div class="hd"><div><h2 class="h2">' . wp_kses_post( $a['title'] ) . '</h2>' . ( $a['text'] ? '<p class="lead">' . wp_kses_post( $a['text'] ) . '</p>' : '' ) . '</div></div><div class="g g3 il">' . ob_get_clean() . '</div></div></section>';
}

/* ---------- Enquiries ---------- */

function sidpin_site_enquiry() {
	$from = wp_parse_url( isset( $_SERVER['HTTP_ORIGIN'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_ORIGIN'] ) ) : (string) wp_get_raw_referer(), PHP_URL_HOST ); // phpcs:ignore
	$text = isset( $_POST['text'] ) ? sanitize_textarea_field( wp_unslash( $_POST['text'] ) ) : ''; // phpcs:ignore
	$who  = 'sidpin_enq_' . md5( isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '' ); // phpcs:ignore
	$many = (int) get_transient( $who );
	if ( wp_parse_url( home_url(), PHP_URL_HOST ) !== $from || strlen( $text ) < 5 || ! empty( $_POST['trap'] ) || $many >= 12 ) { // phpcs:ignore
		wp_send_json_error( null, 400 );
	}
	set_transient( $who, $many + 1, HOUR_IN_SECONDS );
	$text = mb_substr( $text, 0, 3000 );
	$name = preg_match( '/^Your name: (.+)$/m', $text, $m ) ? $m[1] : 'Visitor';
	wp_insert_post( array( 'post_type' => 'site_enquiry', 'post_status' => 'private', 'post_title' => $name . ', ' . wp_date( 'j M Y, g:i a' ), 'post_content' => $text ) );
	wp_mail( get_option( 'admin_email' ), 'New enquiry from ' . $name, $text . "\n\nThe visitor may also have written on WhatsApp." );
	wp_send_json_success();
}
add_action( 'wp_ajax_site_enquiry', 'sidpin_site_enquiry' );
add_action( 'wp_ajax_nopriv_site_enquiry', 'sidpin_site_enquiry' );

/* ---------- Appearance: Website setup and Website details ---------- */

/** Another website from the same builder may have been here before. */
function sidpin_site_ready() {
	$details = sidpin_site_json( 'details' );
	return get_option( 'sidpin_site_pages' ) && get_option( 'sidpin_site_id' ) === $details['id'];
}

add_action(
	'admin_menu',
	function () {
		add_theme_page( 'Website details', 'Website details', 'edit_theme_options', 'site-details', 'sidpin_site_details_page' );
		add_theme_page( 'Website setup', 'Website setup', 'edit_theme_options', 'site-setup', 'sidpin_site_setup_page' );
	}
);

add_action(
	'after_switch_theme',
	function () {
		if ( ! sidpin_site_ready() ) {
			set_transient( 'sidpin_site_open', 1, 60 );
		}
	}
);

add_action(
	'admin_init',
	function () {
		if ( get_transient( 'sidpin_site_open' ) && ! wp_doing_ajax() && current_user_can( 'edit_theme_options' ) ) {
			delete_transient( 'sidpin_site_open' );
			wp_safe_redirect( admin_url( 'themes.php?page=site-setup' ) );
			exit;
		}
		register_setting( 'sidpin_site', 'sidpin_site_details', array( 'type' => 'array', 'sanitize_callback' => 'sidpin_site_clean' ) );
	}
);

function sidpin_site_clean( $in ) {
	$in  = (array) $in;
	$out = array();
	foreach ( array( 'phone', 'wa', 'address' ) as $key ) {
		$out[ $key ] = isset( $in[ $key ] ) ? sanitize_text_field( $in[ $key ] ) : '';
	}
	$out['email']  = isset( $in['email'] ) ? sanitize_email( $in['email'] ) : '';
	$out['prices'] = array();
	foreach ( isset( $in['prices'] ) ? (array) $in['prices'] : array() as $id => $price ) {
		$out['prices'][ sanitize_key( $id ) ] = '' === trim( $price ) ? '' : abs( (float) $price );
	}
	return $out;
}

function sidpin_site_details_page() {
	$old = sidpin_site_json( 'details' );
	$now = sidpin_site_options();
	$row = function ( $key, $label ) use ( $old, $now ) {
		$value = ! empty( $now[ $key ] ) ? $now[ $key ] : $old[ $key ];
		echo '<tr><th scope="row"><label for="sd-' . esc_attr( $key ) . '">' . esc_html( $label ) . '</label></th><td><input class="regular-text" id="sd-' . esc_attr( $key ) . '" name="sidpin_site_details[' . esc_attr( $key ) . ']" value="' . esc_attr( $value ) . '"></td></tr>';
	};
	echo '<div class="wrap"><h1>Website details</h1><p>A change here shows on every page at once.</p><form method="post" action="options.php">';
	settings_fields( 'sidpin_site' );
	echo '<table class="form-table" role="presentation">';
	$row( 'phone', 'Phone' );
	$row( 'wa', 'WhatsApp number' );
	$row( 'email', 'Email' );
	$row( 'address', 'Address' );
	echo '</table><h2>' . esc_html( $old['many'] ) . ' and prices, in rupees</h2><table class="form-table" role="presentation">';
	foreach ( $old['items'] as $item ) {
		$value = isset( $now['prices'][ $item['id'] ] ) && '' !== $now['prices'][ $item['id'] ] ? $now['prices'][ $item['id'] ] : $item['price'];
		echo '<tr><th scope="row"><label for="sp-' . esc_attr( $item['id'] ) . '">' . esc_html( $item['name'] ) . '</label></th><td><input type="number" min="0" step="any" id="sp-' . esc_attr( $item['id'] ) . '" name="sidpin_site_details[prices][' . esc_attr( $item['id'] ) . ']" value="' . esc_attr( $value ) . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Save' );
	echo '</form></div>';
}

function sidpin_site_setup_page() {
	$done = false;
	if ( isset( $_POST['sidpin_site_go'] ) && check_admin_referer( 'sidpin_site_setup' ) && current_user_can( 'edit_theme_options' ) && current_user_can( 'publish_pages' ) ) {
		sidpin_site_import();
		$done = true;
	}
	$content = sidpin_site_json( 'content' );
	$ready   = (bool) sidpin_site_ready();
	echo '<div class="wrap"><h1>Website setup</h1>';
	if ( $done || $ready ) {
		echo '<p>' . ( $done ? 'Your website is ready.' : 'This website was already set up.' ) . '</p><p><a class="button button-primary" href="' . esc_url( home_url( '/' ) ) . '">Open the website</a> <a class="button" href="' . esc_url( admin_url( 'edit.php?post_type=page' ) ) . '">Edit pages</a> <a class="button" href="' . esc_url( admin_url( 'themes.php?page=site-details' ) ) . '">Phone, address and prices</a></p>';
		echo '<h2>Start again</h2><p>This moves the pages made by this theme to the trash and creates them new. Your changes in them stay in the trash.</p>';
	} else {
		echo '<p>One click creates ' . (int) count( $content['pages'] ) . ' pages, ' . (int) count( $content['posts'] ) . ' articles and the menu, and makes Home the first page of this website. Pages you already have stay where they are.</p>';
	}
	echo '<form method="post">';
	wp_nonce_field( 'sidpin_site_setup' );
	echo '<p><button class="button ' . ( $ready || $done ? '' : 'button-primary button-hero' ) . '" name="sidpin_site_go" value="1">' . ( $ready || $done ? 'Create all pages again' : 'Set up my website' ) . '</button></p></form></div>';
}

/** Creates the pages first, so that links between them are known, and then fills them. */
function sidpin_site_import() {
	$content = sidpin_site_json( 'content' );
	$details = sidpin_site_json( 'details' );
	if ( sidpin_site_ready() ) {
		foreach ( (array) get_option( 'sidpin_site_pages', array() ) as $old ) {
			wp_trash_post( $old );
		}
	}
	if ( ! get_option( 'permalink_structure' ) ) {
		global $wp_rewrite;
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
		$wp_rewrite->flush_rules();
	}
	update_option( 'blogname', $details['name'] );
	update_option( 'blogdescription', $details['line'] );
	$map = array();
	foreach ( $content['pages'] as $page ) {
		$map[ $page['slug'] ] = wp_insert_post( array( 'post_type' => 'page', 'comment_status' => 'closed', 'post_status' => 'publish', 'post_title' => $page['title'], 'post_name' => $page['slug'], 'menu_order' => $page['order'], 'post_content' => '' ) );
	}
	foreach ( $content['posts'] as $post ) {
		$map[ $post['slug'] ] = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => $post['title'], 'post_name' => $post['slug'], 'post_date' => $post['date'], 'post_excerpt' => $post['excerpt'], 'post_content' => $post['content'] ) );
		if ( $post['image'] ) {
			sidpin_site_photo( $map[ $post['slug'] ], $post['image'], $post['alt'] );
		}
	}
	update_option( 'sidpin_site_pages', $map );
	update_option( 'sidpin_site_id', $details['id'] );
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $map['home'] );
	/* This is the theme's own HTML, with forms and icons that WordPress would remove for some users. */
	kses_remove_filters();
	foreach ( $content['pages'] as $page ) {
		$id = $map[ $page['slug'] ];
		wp_update_post( array( 'ID' => $id, 'post_content' => wp_slash( sidpin_site_fill( $page['content'] ) ) ) );
		update_post_meta( $id, '_site_title', wp_slash( $page['seo'] ) );
		update_post_meta( $id, '_site_about', wp_slash( $page['about'] ) );
		update_post_meta( $id, '_site_schema', wp_slash( $page['schema'] ) );
		update_post_meta( $id, '_site_inner', $page['inner'] ? '1' : '0' );
	}
	kses_init();
	$hello = get_page_by_path( 'hello-world', OBJECT, 'post' );
	if ( $hello && $hello->post_modified === $hello->post_date ) {
		wp_trash_post( $hello->ID );
	}
	$old_menu = wp_get_nav_menu_object( 'Website menu' );
	if ( $old_menu ) {
		wp_delete_nav_menu( $old_menu->term_id );
	}
	$menu = wp_create_nav_menu( 'Website menu' );
	foreach ( $content['pages'] as $page ) {
		if ( $page['menu'] ) {
			wp_update_nav_menu_item( $menu, 0, array( 'menu-item-title' => $page['title'], 'menu-item-object' => 'page', 'menu-item-object-id' => $map[ $page['slug'] ], 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
		}
	}
	set_theme_mod( 'nav_menu_locations', array_merge( (array) get_theme_mod( 'nav_menu_locations', array() ), array( 'main' => $menu ) ) );
}

function sidpin_site_photo( $post, $path, $alt ) {
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$from = get_template_directory() . '/' . $path;
	if ( ! file_exists( $from ) ) {
		return;
	}
	$up = wp_upload_bits( basename( $path ), null, file_get_contents( $from ) );
	if ( ! empty( $up['error'] ) ) {
		return;
	}
	$type = wp_check_filetype( $up['file'] );
	$id   = wp_insert_attachment( array( 'post_mime_type' => $type['type'], 'post_title' => $alt, 'post_status' => 'inherit' ), $up['file'], $post );
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $up['file'] ) );
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	set_post_thumbnail( $post, $id );
}
`.replace(/\\\$\{(\d)\}/g, "${$1}");

export const BLOCK_JS = String.raw`/* Click a text to write, click a photo to change it. No build step: plain JavaScript. */
( function ( wp ) {
	var el = wp.element.createElement, useRef = wp.element.useRef, useEffect = wp.element.useEffect, useState = wp.element.useState;
	var be = wp.blockEditor, co = wp.components;
	var GROUNDS = [ { label: 'Light', value: 'plain' }, { label: 'Soft', value: 'tint' }, { label: 'Dark', value: 'dark' }, { label: 'Colour', value: 'accent' } ];

	function read( box ) {
		var copy = box.cloneNode( true );
		copy.querySelectorAll( '[contenteditable]' ).forEach( function ( x ) { x.removeAttribute( 'contenteditable' ); } );
		copy.querySelectorAll( '[data-now]' ).forEach( function ( x ) { x.removeAttribute( 'data-now' ); } );
		return copy.innerHTML.trim();
	}

	function Edit( props ) {
		var box = useRef( null ), last = useRef( null ), set = props.setAttributes, html = props.attributes.html || '<section class="s text v-a bg-plain"><div class="w"><h2 class="h2" data-e>A new title</h2><div class="body" data-e>Write here.</div></div></section>';
		var now = useState( null ), pick = now[ 0 ], setPick = now[ 1 ];
		var force = useState( 0 );
		useEffect( function () { if ( box.current && last.current !== html ) { box.current.innerHTML = html; last.current = html; if ( ! props.attributes.html ) { save(); } } }, [ html ] );
		function save() { var h = read( box.current ); last.current = h; set( { html: h } ); }
		function section() { return box.current && box.current.querySelector( '.s' ); }
		function choose( x, kind ) {
			box.current.querySelectorAll( '[data-now]' ).forEach( function ( o ) { o.removeAttribute( 'data-now' ); } );
			if ( x ) { x.setAttribute( 'data-now', '' ); }
			setPick( x ? { el: x, kind: kind } : null );
		}
		function click( e ) {
			var t = e.target, x;
			if ( t.closest( 'a,button,summary' ) ) { e.preventDefault(); }
			if ( ( x = t.closest( '[data-e]' ) ) ) {
				x.contentEditable = 'true'; x.focus();
				choose( x.closest( '[data-b]' ) || x, x.closest( '[data-b]' ) ? 'link' : 'text' ); return;
			}
			if ( ( x = t.closest( '[data-p]' ) ) || ( x = t.closest( '.gb,.tile' ) && t.closest( '.gb,.tile' ).querySelector( '[data-p]' ) ) ) { choose( x, 'photo' ); return; }
			if ( ( x = t.closest( '[data-b]' ) ) ) { choose( x, 'link' ); return; }
			choose( null );
		}
		function blur( e ) { if ( e.target.isContentEditable ) { e.target.removeAttribute( 'contenteditable' ); save(); } }
		function key( e ) {
			if ( ! e.target.isContentEditable ) { return; }
			e.stopPropagation();
			if ( e.key === 'Enter' ) { e.preventDefault(); if ( /^(SPAN|B|DT|DD)$/.test( e.target.tagName ) ) { e.target.blur(); } else { e.target.ownerDocument.execCommand( 'insertLineBreak' ); } }
			if ( e.key === ' ' && e.target.closest( 'button,summary' ) ) { e.preventDefault(); e.target.ownerDocument.execCommand( 'insertText', false, ' ' ); }
			if ( e.key === 'Escape' ) { e.target.blur(); }
		}
		function paste( e ) { if ( e.target.closest( '[contenteditable=true]' ) ) { e.preventDefault(); e.stopPropagation(); e.target.ownerDocument.execCommand( 'insertText', false, e.clipboardData.getData( 'text/plain' ) ); } }
		function photo( m ) { var i = pick.el; i.src = ( m.sizes && ( m.sizes[ '1536x1536' ] || m.sizes.large ) || m ).url; i.removeAttribute( 'srcset' ); i.alt = m.alt || ''; save(); }
		function row( job ) {
			var r = pick && pick.el.closest( '[data-i]' ); if ( ! r ) { return; }
			if ( job === 'copy' ) { r.parentNode.insertBefore( r.cloneNode( true ), r.nextSibling ); }
			if ( job === 'back' && r.previousElementSibling ) { r.parentNode.insertBefore( r, r.previousElementSibling ); }
			if ( job === 'delete' && r.parentNode.children.length > 1 ) { r.remove(); choose( null ); }
			save(); force[ 1 ]( force[ 0 ] + 1 );
		}
		var s = section(), ground = s ? ( s.className.match( /bg-(plain|tint|dark|accent)/ ) || [] )[ 1 ] : 'plain';
		var inRow = pick && pick.el.isConnected && pick.el.closest( '[data-i]' );
		return el( wp.element.Fragment, null,
			el( be.BlockControls, { group: 'other' },
				pick && pick.kind === 'photo' ? el( be.MediaUploadCheck, null, el( be.MediaUpload, { allowedTypes: [ 'image' ], onSelect: photo, render: function ( o ) { return el( co.ToolbarButton, { onClick: o.open }, 'Change photo' ); } } ) ) : null,
				inRow ? el( co.ToolbarButton, { onClick: function () { row( 'back' ); } }, 'Move back' ) : null,
				inRow ? el( co.ToolbarButton, { onClick: function () { row( 'copy' ); } }, 'One more' ) : null,
				inRow ? el( co.ToolbarButton, { onClick: function () { row( 'delete' ); } }, 'Delete' ) : null
			),
			el( be.InspectorControls, null, el( co.PanelBody, { title: 'This section' },
				el( co.SelectControl, { label: 'Background', value: ground, options: GROUNDS, __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { s.className = s.className.replace( /bg-(plain|tint|dark|accent)/, 'bg-' + v ); save(); force[ 1 ]( force[ 0 ] + 1 ); } } ),
				s && s.querySelector( '[data-until]' ) ? el( co.TextControl, { label: 'Count down to', type: 'datetime-local', value: s.querySelector( '[data-until]' ).getAttribute( 'data-until' ), __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { s.querySelector( '[data-until]' ).setAttribute( 'data-until', v ); save(); force[ 1 ]( force[ 0 ] + 1 ); } } ) : null,
				pick && pick.kind === 'link' ? el( co.TextControl, { label: 'Link of the chosen button', value: pick.el.getAttribute( 'href' ) || '', __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { pick.el.setAttribute( 'href', v ); pick.el.removeAttribute( 'data-book' ); save(); force[ 1 ]( force[ 0 ] + 1 ); } } ) : null,
				pick && pick.kind === 'photo' ? el( co.TextControl, { label: 'What is on the photo (for Google and blind people)', value: pick.el.alt || '', __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { pick.el.alt = v; save(); force[ 1 ]( force[ 0 ] + 1 ); } } ) : null,
				el( 'p', { style: { marginTop: '16px' } }, 'Phone, address and prices: Appearance, Website details.' )
			) ),
			el( 'div', be.useBlockProps( { ref: undefined } ), el( 'div', { ref: box, onClick: click, onBlur: blur, onKeyDown: key, onPaste: paste, suppressContentEditableWarning: true } ) )
		);
	}

	wp.blocks.registerBlockType( 'site/section', {
		apiVersion: 3, title: 'Website section', icon: 'layout', category: 'design', description: 'Click a text to write. Click a photo to change it.',
		attributes: { html: { type: 'string', source: 'raw' } }, supports: { html: false, className: false, customClassName: false },
		edit: Edit,
		save: function ( p ) { return el( wp.element.RawHTML, null, p.attributes.html || '' ); }
	} );

	wp.blocks.registerBlockType( 'site/news', {
		apiVersion: 3, title: 'Latest articles', icon: 'megaphone', category: 'design',
		edit: function ( p ) {
			return el( wp.element.Fragment, null,
				el( be.InspectorControls, null, el( co.PanelBody, { title: 'Articles' },
					el( co.TextControl, { label: 'Title', value: p.attributes.title, __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { p.setAttributes( { title: v } ); } } ),
					el( co.TextControl, { label: 'How many (0 shows all)', type: 'number', min: 0, value: p.attributes.limit, __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { p.setAttributes( { limit: Number( v ) || 0 } ); } } ),
					el( co.SelectControl, { label: 'Background', value: p.attributes.bg, options: GROUNDS, __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, onChange: function ( v ) { p.setAttributes( { bg: v } ); } } )
				) ),
				el( 'div', be.useBlockProps(), el( co.Disabled, null, el( wp.serverSideRender, { block: 'site/news', attributes: p.attributes } ) ) )
			);
		},
		save: function () { return null; }
	} );
} )( window.wp );
`;
