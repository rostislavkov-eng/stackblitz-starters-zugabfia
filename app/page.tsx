import React from "react";

// Самодостаточная версия без внешних библиотек. Меню без «Подписка». Логотип-перо восстановлен.
// Секции: Hero, About, Works, Gallery, Music, Letters, Newsletter, Contact, Footer.

export default function AlQuotionSite() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Feather (перо) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-zinc-900"
              aria-hidden
            >
              <path d="M20.5 3.5c-4 0-9.5 3-12.5 6.5C5 13 4 16 3.5 18.5l2-.5C7 13 9 10 12 8c2.5-1.7 5.5-2.5 8.5-2.5Z"/>
              <path d="M20.5 3.5c-1 2-3 4.5-6 6.5-3 2-6 3-9 3.5"/>
              <path d="M5 20l3-3"/>
            </svg>
            <span className="font-serif text-xl tracking-wide">Аль Квотион</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-zinc-600">Обо мне</a>
            <a href="#works" className="hover:text-zinc-600">Книги и тексты</a>
            <a href="#gallery" className="hover:text-zinc-600">Живопись</a>
            <a href="#music" className="hover:text-zinc-600">Музыка</a>
            <a href="#letters" className="hover:text-zinc-600">Письма читательниц</a>
            <a href="#contact" className="hover:text-zinc-600">Контакты</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/60 to-white" />
        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl leading-tight">
                Любовь, которая оставляет тишину <span className="text-zinc-500">внутри</span>
              </h1>
              <p className="mt-5 text-lg text-zinc-700 leading-relaxed">
                Поэт, писатель и художник. Я пишу о том, как любовь рвёт и собирает заново,
                как память пахнет дождём, и как одиночество бывает честнее любых обещаний.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#works" className="rounded-2xl px-6 py-3 bg-zinc-900 text-white text-sm">Читать фрагменты</a>
                <a href="#gallery" className="rounded-2xl px-6 py-3 border border-zinc-300 text-sm">Смотреть картины</a>
                <a href="#music" className="rounded-2xl px-6 py-3 border border-zinc-300 text-sm">Слушать</a>
              </div>
              <p className="mt-4 text-sm text-zinc-500">Новый сборник «Там, где боли хватает на двоих» — предзаказ открыт.</p>
            </div>
            <div className="">
              <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-br from-zinc-200 via-rose-100 to-white shadow-xl border border-white/60 overflow-hidden flex items-end">
                <div className="p-6 w-full">
                  <blockquote className="text-zinc-700 leading-relaxed">
                    <span className="text-4xl align-top text-zinc-400">“</span>
                    В каждом «не звони» спрятан крик о помощи. В каждом прощании — маленькая надежда, что меня всё-таки удержат.
                  </blockquote>
                  <div className="mt-4 text-sm text-zinc-500">— из дневников, 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2">
            <h2 className="font-serif text-3xl">Кто такой Аль Квотион</h2>
            <p className="mt-4 text-zinc-700 leading-relaxed">
              Меня узнают по голосу — тихому и упрямому. Я собираю истории женщин,
              переживших шрамы от любви: разводы, внезапные потери, невозможные встречи.
              Я верю, что слова могут быть бережными, а картины — честными. Мои тексты —
              не терапия, но рядом с ними обычно становится легче дышать.
            </p>
            <ul className="mt-6 space-y-3 text-zinc-700">
              <li>• Автор четырёх сборников прозы и поэзии о любви и расставаниях.</li>
              <li>• Персональные выставки камерной живописи в Москве, Санкт‑Петербурге и Дубае.</li>
              <li>• Веду закрытую рассылку «Письма тем, кто не спит» — каждую пятницу.</li>
            </ul>
          </div>
          
        </div>
      </section>

      {/* Works */}
      <section id="works" className="bg-white border-y border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 rounded-full bg-zinc-900" />
            <h2 className="font-serif text-3xl">Книги и тексты</h2>
          </div>
          <p className="mt-3 text-zinc-700">Подборка фрагментов для первого знакомства.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {snippets.map((s, i) => (
              <div key={i} className="rounded-3xl h-full border border-zinc-200 p-6">
                <div className="text-lg font-medium">{s.title}</div>
                <p className="mt-3 text-zinc-700 leading-relaxed">{s.text}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-800">Купить книгу <span aria-hidden>→</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 rounded-full bg-zinc-900" />
          <h2 className="font-serif text-3xl">Живопись</h2>
        </div>
        <p className="mt-3 text-zinc-700">Камерные полотна о памяти, воде и свете. Небольшая галерея последних работ.</p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-zinc-200 via-rose-100 to-white border border-white shadow" />
          ))}
        </div>
        <div className="mt-6 text-sm">
          <a href="#contact" className="inline-flex items-center gap-2 hover:text-zinc-700">Запросить каталог работ <span aria-hidden>→</span></a>
        </div>
      </section>

      {/* Music */}
      <section id="music" className="bg-rose-50/60 border-y border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 rounded-full bg-zinc-900" />
            <h2 className="font-serif text-3xl">Музыка</h2>
          </div>
          <p className="mt-3 text-zinc-700">Песни и инструментальные композиции, вдохновлённые стихами и картинами.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-3xl border border-zinc-200 p-6">
                <div className="text-lg font-medium">Трек {i + 1}</div>
                <audio controls className="w-full mt-3">
                  <source src={`track${i + 1}.mp3`} type="audio/mpeg" />
                  Ваш браузер не поддерживает аудио.
                </audio>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Letters */}
      <section id="letters" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 rounded-full bg-zinc-900" />
          <h2 className="font-serif text-3xl">Письма читательниц</h2>
        </div>
        <p className="mt-3 text-zinc-700">Фрагменты с разрешения авторок писем.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-3xl border border-zinc-200 p-6">
              <p className="text-zinc-800 leading-relaxed">“{t.text}”</p>
              <div className="mt-3 text-sm text-zinc-600">— {t.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="bg-white border-y border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-serif text-3xl">Рассылка «Письма тем, кто не спит»</h2>
            <p className="mt-4 text-zinc-700 leading-relaxed">
              Один раз в неделю — короткое письмо о любви, потерях и силе жить дальше.
              Без рекламы, только тёплые слова и новые тексты первыми.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200 p-6 space-y-4">
            <div className="text-sm text-zinc-600">Оставьте e‑mail, и я пришлю письмо в ближайшую пятницу</div>
            <div className="flex gap-3">
              <input type="email" placeholder="ваш.email@example.com" className="rounded-2xl border border-zinc-300 px-3 py-2 flex-1"/>
              <button className="rounded-2xl px-4 py-2 bg-zinc-900 text-white text-sm">Подписаться</button>
            </div>
            <p className="text-xs text-zinc-500">Нажимая «Подписаться», вы принимаете политику конфиденциальности.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="font-serif text-3xl">Контакты</h2>
            <p className="mt-4 text-zinc-700">По вопросам сотрудничества, частных чтений и приобретения картин:</p>
            <ul className="mt-4 text-zinc-700 space-y-1">
              <li>Почта: <a className="underline decoration-dotted" href="mailto:press@alquotion.art">press@alquotion.art</a></li>
              <li>Instagram*: <a className="underline decoration-dotted" href="#">@al.quotion</a> <span className="text-xs text-zinc-500">*запрещённая в РФ организация</span></li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a className="rounded-2xl px-4 py-2 bg-zinc-900 text-white text-sm" href="#music">Прослушать музыку</a>
              <a className="rounded-2xl px-4 py-2 border border-zinc-300 text-sm" href="#about">Биография</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-zinc-500 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Аль Квотион. Все права защищены.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-700">Instagram*</a>
            <a href="#" className="hover:text-zinc-700">Политика конфиденциальности</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const snippets = [
  {
    title: "Там, где боли хватает на двоих",
    text: "Я не злюсь — просто мой дом стал тише. Здесь больше не хлопают двери и не спорят чашки с полками. Твоя щётка умерла первой, моя ещё держится. Мы оба живём на выдержке, как старое вино, которое так и не открыли на праздник.",
  },
  {
    title: "Почтовый ящик",
    text: "Каждое утро я заглядываю в пустой ящик, как в колодец. Иногда слышу эхо — это прошлые письма отзываются на мой голос. В одном из них ты ещё говоришь «мы», и это слово пахнет тёплым хлебом.",
  },
  {
    title: "Сломанная зима",
    text: "Зима у меня внутри, но она не для ёлок. Там снег идёт не с неба, а снизу вверх — из обуви, в которую насыпало обещаний. Я вытряхиваю их, улыбаюсь почтальонке и говорю: «До весны».",
  },
];

const testimonials = [
  { author: "Анна, 42 года", text: "После ваших стихов я впервые за долгое время уснула без слёз. Вы как будто рядом сидели и молчали со мной — и этого хватило." },
  { author: "Марина, 38 лет", text: "Ваша проза — будто прогулка под дождём: промокнешь, зато понимаешь, что всё ещё живая." },
  { author: "Екатерина, 51 год", text: "Картин немного, а тишины от них — на неделю. Спасибо за бережность к боли." },
];
