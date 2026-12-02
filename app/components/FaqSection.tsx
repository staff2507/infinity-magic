'use client';

import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: 'Возможна ли полноценная работа и диагностика на расстоянии?',
    answer:
      'Да. Для энергетического воздействия и просмотра ситуации личное присутствие не требуется. Работа проводится по актуальным фотографиям, именам и датам рождения. Энергетическое поле человека не имеет географических границ, поэтому дистанционный формат полностью идентичен личному приему по эффективности.',
  },
  {
    question: 'Безопасно ли обращаться за магической помощью, не будет ли «отката»?',
    answer:
      'Любое вмешательство требует грамотной постановки защиты. Перед началом основной работы проводится диагностика, выявляются слабые места и устанавливаются необходимые обереги и отводы. Это полностью исключает негативные последствия или перетяг проблем на заказчика и его близких.',
  },
  {
    question: 'Как быстро наступает результат после проведения обряда?',
    answer:
      'Сроки зависят от сложности ситуации, наличия сторонних воздействий и личной энергетики участников. Первые подвижки обычно заметны в течение от нескольких дней до одного лунного цикла (28 дней). В сложных, застарелых случаях раскрутка работы может занять больше времени — точный прогноз дается после диагностики.',
  },
  {
    question: 'Гарантируется ли полная конфиденциальность обращения?',
    answer:
      'Абсолютно. Вся информация, фотографии и детали вашей ситуации остаются строго между нами. Переписка не передается третьим лицам, а после завершения работы все рабочие материалы удаляются.',
  },
  {
    question: 'Что нужно подготовить для первичного обращения и диагностики?',
    answer:
      'Для первого шага достаточно написать в любой удобный мессенджер (Telegram, WhatsApp, Viber) или на почту, кратко описав суть проблемы. Также потребуются свежие фотографии участников ситуации (без фильтров и солнечных очков), их имена и даты рождения.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  // Микроразметка Schema.org для поисковых систем
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-full py-16 px-4 bg-[#050505] border-t border-zinc-900">
      {/* Скрипт микроразметки для SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-red-400 mb-3">
            Ответы на частые вопросы
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-[#c5a880] tracking-widest uppercase">
            Условия и порядок работы
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-[#0a0505] border border-zinc-800/80 transition-colors duration-300 hover:border-[#c5a880]/40"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4 focus:outline-none"
                >
                  <span
                    className={`font-serif text-base md:text-lg tracking-wide transition-colors duration-200 ${
                      isOpen ? 'text-[#c5a880]' : 'text-white hover:text-[#c5a880]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span className="text-[#c5a880] text-xl font-light shrink-0 w-6 text-center select-none">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 md:px-6 md:pb-6 pt-0 border-t border-zinc-900/80">
                    <p className="text-sm md:text-base text-zinc-400 leading-relaxed pt-4">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}