<script>
  let { name = 'spark', size = 18, class: className = '' } = $props();
</script>

<svg
  class="ui-icon {className}"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.6"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
>
  {#if name === 'globe'}
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.7 2.5 4 5.5 4 9s-1.3 6.5-4 9c-2.7-2.5-4-5.5-4-9s1.3-6.5 4-9Z" />
  {:else if name === 'layout'}
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M9 9v11" />
  {:else if name === 'window'}
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
    <path d="M7 6.5h.01M10 6.5h.01" />
  {:else if name === 'code'}
    <path d="m8 7-5 5 5 5" />
    <path d="m16 7 5 5-5 5" />
    <path d="m13.5 4-3 16" />
  {:else if name === 'terminal'}
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  {:else if name === 'plug'}
    <path d="M9 3v5M15 3v5" />
    <path d="M7 8h10v4a5 5 0 0 1-10 0V8Z" />
    <path d="M12 17v4" />
  {:else if name === 'phone'}
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M11 18.5h2" />
  {:else if name === 'bot'}
    <rect x="4" y="8" width="16" height="11" rx="3" />
    <path d="M12 4v4M2 12.5v3M22 12.5v3" />
    <circle cx="9" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <path d="M9.5 16.5h5" />
  {:else if name === 'zap'}
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  {:else if name === 'chat'}
    <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    <path d="M8 10h8M8 13h5" />
  {:else if name === 'whatsapp'}
    <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.4a8.5 8.5 0 1 1 15.5-4.5Z" />
    <path d="M9 8.2c.4-.4 1-.2 1.2.3l.6 1.2c.1.3.1.6-.1.8l-.5.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.5-.3.8-.1l1.2.6c.5.2.5.8.1 1.1-.6.5-1.4.7-2.1.6-2.4-.3-4.4-2.3-4.7-4.7-.1-.8.1-1.5.7-2.1Z" />
  {:else if name === 'telegram'}
    <path d="M21 3 3 10.5l6 2.3L18.5 6 11 14.5l.5 5.5 2.8-3.4 4.2 2.7L21 3Z" />
  {:else if name === 'facebook'}
    <path d="M14 8.5h2.5V5H14c-2.2 0-4 1.8-4 4v2H7.5v3.5H10V21h3.5v-6.9h2.6l.5-3.1h-3.1V9c0-.3.2-.5.5-.5Z" />
  {:else if name === 'github'}
    <path d="M9.5 20c-4 1.1-4-2-5-2.5" />
    <path d="M15 21v-3.2c0-.9.3-1.5.8-2-2.7-.3-5.3-1.3-5.3-5.8a4.5 4.5 0 0 1 1.2-3.1 4.2 4.2 0 0 1 .1-3.1s1-.3 3.3 1.2a11.4 11.4 0 0 1 5.8 0c2.3-1.5 3.3-1.2 3.3-1.2a4.2 4.2 0 0 1 .1 3.1 4.5 4.5 0 0 1 1.2 3.1c0 4.5-2.6 5.5-5.3 5.8.4.4.7 1 .8 1.8V21" />
  {:else if name === 'target'}
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  {:else if name === 'users'}
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20v-1.2A5.8 5.8 0 0 1 8.8 13h.4A5.8 5.8 0 0 1 15 18.8V20" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14.5a4.3 4.3 0 0 1 4 4.3V20" />
  {:else if name === 'calendar'}
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  {:else if name === 'check-circle'}
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.7 2.7L16 9.5" />
  {:else if name === 'check'}
    <path d="m5 12.5 4.2 4.2L19 7" />
  {:else if name === 'layers'}
    <path d="M12 3 3 8l9 5 9-5-9-5Z" />
    <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
  {:else if name === 'folder'}
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
  {:else if name === 'route'}
    <circle cx="5" cy="6" r="2" />
    <circle cx="19" cy="18" r="2" />
    <path d="M7 6h7a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h7" />
  {:else if name === 'activity'}
    <path d="M3 12h4l3-8 4 16 3-8h4" />
  {:else if name === 'user'}
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
  {:else if name === 'help-circle'}
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.9.6-1.5 1.2-1.5 2.3" />
    <circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none" />
  {:else if name === 'mail'}
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  {:else if name === 'file'}
    <path d="M6 3h8l4 4v14H6V3Z" />
    <path d="M14 3v4h4M9 12h6M9 16h4" />
  {:else if name === 'compass'}
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5.2-5.2 2 2-5.2 5.2-2Z" />
  {:else if name === 'link'}
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  {:else if name === 'home'}
    <path d="m3 11 9-8 9 8" />
    <path d="M5 10v10h14V10M10 20v-5h4v5" />
  {:else if name === 'arrow-up'}
    <path d="M12 19V5M6 11l6-6 6 6" />
  {:else if name === 'arrow-down'}
    <path d="M12 5v14M6 13l6 6 6-6" />
  {:else if name === 'arrow-left'}
    <path d="M19 12H5M11 6l-6 6 6 6" />
  {:else if name === 'arrow-right'}
    <path d="M5 12h14M13 6l6 6-6 6" />
  {:else if name === 'external'}
    <path d="M14 4h6v6" />
    <path d="m20 4-9 9" />
    <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  {:else if name === 'play'}
    <circle cx="12" cy="12" r="9" />
    <path d="m10 8.5 6 3.5-6 3.5v-7Z" />
  {:else if name === 'plus'}
    <path d="M12 5v14M5 12h14" />
  {:else if name === 'clipboard'}
    <rect x="5" y="4" width="14" height="17" rx="2" />
    <path d="M9 4h6v3H9V4ZM8.5 11h7M8.5 15h4" />
  {:else if name === 'lightbulb'}
    <path d="M9 18h6M10 21h4" />
    <path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.7-1.5 1.5-1.5 2.5h-4c0-1-.7-1.8-1.5-2.5Z" />
  {:else if name === 'package'}
    <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
    <path d="m3 8 9 5 9-5M12 13v8" />
  {:else if name === 'star'}
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  {:else if name === 'fork'}
    <circle cx="6" cy="5" r="2" />
    <circle cx="18" cy="5" r="2" />
    <circle cx="12" cy="19" r="2" />
    <path d="M6 7v2a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V7M12 13v4" />
  {:else if name === 'search'}
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  {:else if name === 'menu'}
    <path d="M4 8h16M4 16h16" />
  {:else if name === 'close'}
    <path d="M5 5l14 14M19 5 5 19" />
  {:else if name === 'download'}
    <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />
  {:else if name === 'copy'}
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  {:else if name === 'refresh'}
    <path d="M20 11a8 8 0 0 0-14.7-4M4 4v4h4" />
    <path d="M4 13a8 8 0 0 0 14.7 4M20 20v-4h-4" />
  {:else if name === 'alert'}
    <path d="M12 3 2.5 20h19L12 3Z" />
    <path d="M12 9v5" />
    <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
  {:else if name === 'info'}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6" />
    <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
  {:else if name === 'building'}
    <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15 9h3a2 2 0 0 1 2 2v10M2 21h20" />
    <path d="M8 7h3M8 11h3M8 15h3" />
  {:else if name === 'map-pin'}
    <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  {:else if name === 'send'}
    <path d="M21 3 3 10.5l6.5 2.5L12 20l9-17Z" />
    <path d="m9.5 13 5.5-5.5" />
  {:else if name === 'trash'}
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
  {:else if name === 'git-branch'}
    <circle cx="6" cy="5" r="2" />
    <circle cx="6" cy="19" r="2" />
    <circle cx="18" cy="8" r="2" />
    <path d="M6 7v10M18 10c0 4-6 2-12 5" />
  {:else if name === 'database'}
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
  {:else if name === 'wrench'}
    <path d="M14.5 6.5a4.5 4.5 0 0 0 5.8 5.8L11 21.6a2.1 2.1 0 0 1-3-3l8.3-8.3a4.5 4.5 0 0 1-1.8-3.8Z" />
    <path d="m14.5 6.5 3 3" />
  {:else if name === 'filter'}
    <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />
  {:else if name === 'briefcase'}
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" />
  {:else if name === 'sun'}
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
  {:else if name === 'moon'}
    <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
  {:else if name === 'clock'}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  {:else}
    <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    <path d="M19 16.5v3M17.5 18h3" />
  {/if}
</svg>
