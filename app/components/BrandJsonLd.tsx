export default function BrandJsonLd() {
  const siteUrl = 'https://magicianherald.com'; // Замени на твой актуальный домен

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Magician Herald',
        description:
          'Практикующая помощь в решении сложных жизненных ситуаций, обретении гармонии и защите вашего будущего. Дистанционная диагностика и магическая практика.',
        inLanguage: 'ru',
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#organization`,
        name: 'Magician Herald',
        url: siteUrl,
        logo: `${siteUrl}/icon.png`,
        image: `${siteUrl}/images/star-hero.webp`,
        description:
          'Эзотерическая и магическая практика: любовная магия, бизнес-магия, постановка защиты, снятие негатива и диагностика ситуаций. Индивидуальная дистанционная работа.',
        priceRange: '$$',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Дистанционно по всему миру',
        },
        knowsAbout: [
          'Диагностика и гадание',
          'Любовная магия',
          'Защитная магия',
          'Снятие негативных воздействий',
          'Денежная и бизнес-магия',
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}