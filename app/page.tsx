export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-10">
        <h1 className="text-lg md:text-3xl font-bold text-slate-800">
          Mini Blog Explorer
        </h1>
        <p className="mt-3 text-slate-600">
          Навчальний проєкт. Тут ми вчимо{" "}
          <span className="font-semibold text-blue-600">Tailwind</span>,{" "}
          <span className="font-semibold text-blue-600">SWR</span> і всі типи
          рендерингу в Next.js.
        </p>

        <div className="mt-8 grid gap-3">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500 text-white font-semibold text-sm">
              1
            </span>
            <span className="text-slate-700">SSG — статична генерація</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white font-semibold text-sm">
              2
            </span>
            <span className="text-slate-700">SSR — рендер на сервері</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-semibold text-sm">
              3
            </span>
            <span className="text-slate-700">
              ISR — інкрементальна регенерація
            </span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-purple-500 text-white font-semibold text-sm">
              4
            </span>
            <span className="text-slate-700">
              CSR — рендер на клієнті + SWR
            </span>
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Сторінки зʼявляться по мірі того, як ми будемо їх створювати.
        </p>
      </div>
    </main>
  );
}
