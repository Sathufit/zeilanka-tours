import Script from "next/script";

// Optional visitor statistics. Each one is off until its ID is set (see .env.example),
// and nothing is loaded at all without one. Check whether you need a cookie banner first,
// especially for visitors from the EU and UK.
//
// Every tap on a WhatsApp or Telegram link is counted as a lead in each tool that is on:
// Yandex Metrika goal "contact", Google Analytics event "generate_lead", Meta Pixel "Lead".
const id = (name: string, pattern: RegExp) => {
  const value = process.env[name]?.trim();
  return value && pattern.test(value) ? value : undefined;
};

export function Analytics() {
  const metrika = id("NEXT_PUBLIC_YANDEX_METRIKA_ID", /^\d+$/);
  const ga = id("NEXT_PUBLIC_GA_ID", /^G-[A-Z0-9]+$/);
  const pixel = id("NEXT_PUBLIC_META_PIXEL_ID", /^\d+$/);
  if (!metrika && !ga && !pixel) return null;

  return (
    <>
      {metrika && (
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${metrika},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
        </Script>
      )}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      {pixel && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
      <Script id="lead-tracking" strategy="afterInteractive">
        {`document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="https://wa.me"],a[href^="https://t.me"]');if(!a)return;var via=a.href.indexOf('t.me')>-1?'telegram':'whatsapp';${metrika ? `if(window.ym)ym(${metrika},'reachGoal','contact',{via:via});` : ""}${ga ? `if(window.gtag)gtag('event','generate_lead',{method:via});` : ""}${pixel ? `if(window.fbq)fbq('track','Lead',{content_name:via});` : ""}},{capture:true});`}
      </Script>
    </>
  );
}
