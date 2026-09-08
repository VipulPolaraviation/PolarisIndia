<?php
/**
 * Secrets for the contact form.
 *
 * Copy this to your cPanel home directory as `polaris-config.php` — ONE LEVEL
 * ABOVE public_html, so it is never served over HTTP even if PHP is disabled:
 *
 *   /home/<cpanel-user>/polaris-config.php     <-- here
 *   /home/<cpanel-user>/public_html/           <-- the site
 *
 * Then chmod it to 600 so only your account can read it.
 */

return [
    // From https://resend.com/api-keys. A send-only key is enough.
    'api_key' => 'Verify your api key',

    // Where enquiries are delivered.
    'to' => 'contact@polarisaviation.in',

    // Leave '' while testing: Resend's shared sender only delivers to the
    // address that owns the Resend account, which is the 'to' above.
    //
    // For launch, verify polarisaviation.in at https://resend.com/domains and
    // then set something like:
    //   'from' => ' Polaris Aviation <website@polarisaviation.in>',
    'from' => '',

    // Optional. Defaults to public_html/api/polaris_lockup_email.png, which the
    // build already places there. Only set this if you move the file.
    'logo' => '',
];
