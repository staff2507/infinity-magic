interface StepRequirement {
  number: string;
  title: string;
  description: string;
}

const requirements: StepRequirement[] = [
  {
    number: '01',
    title: 'Краткое описание ситуации',
    description:
      'Опишите суть проблемы своими словами, без лишних деталей. Укажите, как давно возникла ситуация и какого именно результата вы хотите достичь.',
  },
  {
    number: '02',
    title: 'Имена и даты рождения',
    description:
      'Потребуются полные имена и точные даты рождения всех ключевых участников ситуации (ваши и человека, на которого направлена работа).',
  },
  {
    number: '03',
    title: 'Актуальные фотографии',
    description:
      'Свежие снимки (не старше полугода), на которых хорошо видны глаза. Без фильтров, ретуши, солнечных очков и посторонних людей в кадре.',
  },
];

export default function FirstStepSection() {
  return (
    <section className="w-full py-16 px-4 bg-[#050505] border-t border-zinc-900">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-red-400 mb-3">
            Подготовка к диагностике
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-[#c5a880] tracking-widest uppercase">
            С чего начинается работа
          </h2>
          <p className="text-sm md:text-base text-zinc-400 mt-4 max-w-xl mx-auto leading-relaxed">
            Чтобы просмотр ситуации прошел максимально точно и без лишних вопросов, подготовьте для первого сообщения три базовых элемента:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {requirements.map((item) => (
            <div
              key={item.number}
              className="bg-[#0a0505] border border-zinc-800/80 p-6 md:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 transition-colors duration-300 hover:border-[#c5a880]/40"
            >
              <span className="font-serif text-2xl md:text-3xl text-red-400 tracking-widest shrink-0 select-none">
                {item.number}
              </span>
              <div className="space-y-2">
                <h3 className="font-serif text-lg md:text-xl text-[#c5a880] tracking-wide">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-5 bg-[#0a0505] border border-red-950/50 text-center">
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Выберите удобный мессенджер ниже, отправьте материалы и дождитесь ответа. <span className="text-red-400">Конфиденциальность каждого обращения строго соблюдается.</span>
          </p>
        </div>
      </div>
    </section>
  );
}