<?php

namespace Tests\Feature;

use Tests\TestCase;

class PwaTest extends TestCase
{
    public function test_home_page_includes_pwa_metadata(): void
    {
        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertSee('rel="manifest" href="/manifest.webmanifest"', false);
        $response->assertSee('name="theme-color" content="#042450"', false);
        $response->assertSee('name="mobile-web-app-capable" content="yes"', false);
    }

    public function test_home_page_includes_icon_and_share_image_links(): void
    {
        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertSee('rel="icon" href="/favicon.ico" sizes="any"', false);
        $response->assertSee('rel="icon" href="/favicon.svg" type="image/svg+xml"', false);
        $response->assertSee('rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"', false);
        $response->assertSee('property="og:image" content="' . asset('og-image.png') . '"', false);
    }

    public function test_pwa_files_exist(): void
    {
        $this->assertFileExists(public_path('manifest.webmanifest'));
        $this->assertFileExists(public_path('sw.js'));
        $this->assertFileExists(public_path('favicon.ico'));
        $this->assertFileExists(public_path('favicon.svg'));
        $this->assertFileExists(public_path('apple-touch-icon.png'));
        $this->assertFileExists(public_path('og-image.png'));
    }

    public function test_manifest_icons_exist_and_include_maskable_variants(): void
    {
        /** @var array{name: string, theme_color: string, icons: list<array{src: string, sizes: string, purpose?: string}>} $manifest */
        $manifest = json_decode(file_get_contents(public_path('manifest.webmanifest')), true, flags: JSON_THROW_ON_ERROR);

        $this->assertSame('CG Consultancy', $manifest['name']);
        $this->assertSame('#042450', $manifest['theme_color']);

        foreach ($manifest['icons'] as $icon) {
            $this->assertFileExists(public_path(ltrim($icon['src'], '/')));
        }

        $maskableSizes = collect($manifest['icons'])
            ->where('purpose', 'maskable')
            ->pluck('sizes')
            ->all();

        $this->assertEqualsCanonicalizing(['192x192', '512x512'], $maskableSizes);
    }

    public function test_pwa_icons_have_their_declared_dimensions(): void
    {
        $expectedSizes = [
            'favicon-16x16.png' => 16,
            'favicon-32x32.png' => 32,
            'apple-touch-icon.png' => 180,
            'android-chrome-192x192.png' => 192,
            'android-chrome-512x512.png' => 512,
            'maskable-icon-192x192.png' => 192,
            'maskable-icon-512x512.png' => 512,
        ];

        foreach ($expectedSizes as $file => $size) {
            [$width, $height] = getimagesize(public_path($file));

            $this->assertSame([$size, $size], [$width, $height], "{$file} should be {$size}x{$size}");
        }
    }
}
