"use client";

import { useMemo, useState } from "react";
import { bookPages, totalPages } from "@/data/book";

const introParagraphs = [
  "स्वामी विवेकानंदांचे प्रेरणादायी जीवन, त्यांच्या अतुलनीय विचारसरणी आणि कार्ययोगी ध्यासाविषयीचे हे पुस्तक मराठी वाचकांसाठी सादर केले आहे. अध्यात्म, विज्ञान, सेवा आणि नेतृत्व या सर्व क्षेत्रांत त्यांनी दिलेला संदेश आजच्या पिढीसाठी तितकाच महत्त्वाचा आहे.",
  "३०० पानांच्या या सखोल प्रवासात त्यांच्या बालपणापासून जागतिक मंचांवरील प्रभावी उपस्थितीपर्यंतचे अनेक आयाम उलगडले आहेत. त्यांच्या भाषणांतील प्रेरक शाश्वतता आणि सामाजिक परिवर्तनासाठी केलेल्या प्रयत्नांसोबतच आधुनिक काळातील अनुप्रयोगांवरही प्रकाश टाकला आहे.",
  "प्रत्येक पान स्वामी विवेकानंदांच्या विचारांच्या एखाद्या विशिष्ट पैलूला नेमकेपणाने उभे करते. वाचकाला आत्मचिंतन आणि कृतीशील प्रेरणा मिळावी अशी रचना केली आहे. तुम्हाला हवा असलेला विषय शोधण्यासाठी शोधपट्टीचा वापर करा किंवा पान क्रमांकावरून थेट वाचन सुरू ठेवा.",
];

type SearchResult = {
  pageNumber: number;
  sectionTitle: string;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedPage, setSelectedPage] = useState<number>(1);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPages = useMemo(() => {
    if (!normalizedQuery) {
      return bookPages;
    }
    return bookPages.filter((page) => {
      const haystack = [
        page.sectionTitle,
        ...page.paragraphs,
        ...page.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const activePage =
    filteredPages.find((page) => page.pageNumber === selectedPage) ??
    filteredPages[0] ??
    bookPages[0];

  const searchSuggestions: SearchResult[] = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }
    return filteredPages.slice(0, 10).map((page) => ({
      pageNumber: page.pageNumber,
      sectionTitle: page.sectionTitle,
    }));
  }, [filteredPages, normalizedQuery]);

  const handlePrev = () => {
    if (!filteredPages.length) {
      return;
    }
    const currentIndex = filteredPages.findIndex(
      (page) => page.pageNumber === activePage.pageNumber,
    );
    if (currentIndex > 0) {
      setSelectedPage(filteredPages[currentIndex - 1]?.pageNumber ?? 1);
      return;
    }
    if (activePage.pageNumber > 1) {
      setSelectedPage(activePage.pageNumber - 1);
    }
  };

  const handleNext = () => {
    if (!filteredPages.length) {
      return;
    }
    const currentIndex = filteredPages.findIndex(
      (page) => page.pageNumber === activePage.pageNumber,
    );
    if (currentIndex < filteredPages.length - 1) {
      setSelectedPage(filteredPages[currentIndex + 1]?.pageNumber ?? totalPages);
      return;
    }
    if (activePage.pageNumber < totalPages) {
      setSelectedPage(activePage.pageNumber + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-slate-100 text-slate-900">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-10">
        <header className="rounded-3xl border border-orange-200 bg-white/60 px-6 py-10 shadow-sm backdrop-blur-md">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-orange-900 sm:text-5xl">
                स्वामी विवेकानंद: प्रेरणादायी जीवनचरित्र
              </h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                ३०० पानांची सखोल मराठी अभ्यासयात्रा
              </p>
            </div>
            <div className="grid gap-3 text-lg leading-relaxed text-slate-700 sm:text-xl">
              {introParagraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <label
              htmlFor="search"
              className="text-sm font-semibold tracking-wide text-orange-700 sm:w-40"
            >
              पुस्तकात शोधा
            </label>
            <div className="relative flex-1">
              <input
                id="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="उदा. सेवा, योग, नेतृत्व, राष्ट्र..."
                className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              />
              {searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-10 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-orange-200 bg-white shadow-lg">
                  <ul className="divide-y divide-orange-100 text-sm">
                    {searchSuggestions.map((suggestion) => (
                      <li key={suggestion.pageNumber}>
                        <button
                          type="button"
                          onClick={() => setSelectedPage(suggestion.pageNumber)}
                          className="flex w-full flex-col gap-1 px-4 py-3 text-left transition hover:bg-orange-50"
                        >
                          <span className="text-[13px] font-semibold text-orange-600">
                            पान {suggestion.pageNumber.toString()}
                          </span>
                          <span className="text-slate-700">
                            {suggestion.sectionTitle}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[minmax(260px,320px),1fr]">
          <aside className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="flex items-baseline justify-between">
              <h2 className="text-base font-semibold text-orange-800">
                विषय सूची
              </h2>
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                पानांची संख्या: {totalPages}
              </span>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
            <div className="grid gap-1 overflow-y-auto pr-2 text-sm md:max-h-[600px] lg:max-h-[750px]">
              {filteredPages.map((page) => {
                const isActive = page.pageNumber === activePage.pageNumber;
                return (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => setSelectedPage(page.pageNumber)}
                    className={`flex flex-col rounded-2xl border px-4 py-3 text-left transition ${
                      isActive
                        ? "border-orange-400 bg-orange-50 text-orange-900 shadow-sm"
                        : "border-transparent hover:bg-orange-50/70"
                    }`}
                  >
                    <span className="text-xs font-semibold tracking-wide text-orange-600">
                      पान {page.pageNumber.toString()}
                    </span>
                    <span className="font-medium text-slate-700">
                      {page.sectionTitle}
                    </span>
                  </button>
                );
              })}
              {filteredPages.length === 0 && (
                <div className="rounded-xl border border-dashed border-orange-200 bg-white/70 px-4 py-6 text-center text-sm text-slate-500">
                  दिलेल्या शोधात कोणतेही पान सापडले नाही. कृपया वेगळा शब्द वापरून पाहा.
                </div>
              )}
            </div>
          </aside>

          <article className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur lg:p-10">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-xs font-semibold text-orange-700">
                पान {activePage.pageNumber.toString()} / {totalPages}
              </span>
              <h2 className="text-2xl font-bold leading-tight text-orange-900 sm:text-3xl">
                {activePage.sectionTitle}
              </h2>
            </div>
            <div className="grid gap-5 text-lg leading-relaxed text-slate-700">
              {activePage.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                प्रमुख शब्द
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {activePage.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activePage.pageNumber === 1}
                className="flex items-center justify-center gap-2 rounded-full border border-orange-300 px-6 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                मागील पान
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activePage.pageNumber === totalPages}
                className="flex items-center justify-center gap-2 rounded-full border border-orange-500 bg-orange-500 px-6 py-2 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                पुढील पान
              </button>
            </div>
          </article>
        </section>

        <footer className="rounded-3xl border border-orange-200 bg-orange-50/80 px-6 py-6 text-sm text-orange-800 shadow-sm backdrop-blur">
          <p>
            स्वामी विवेकानंदांनी मांडलेल्या सर्वसमावेशक विचारांची ही डिजिटल आवृत्ती
            सतत अद्ययावत ठेवण्यात येईल. अभ्यासक, विद्यार्थी आणि संशोधक यांना
            संदर्भासाठी आणि प्रेरणेकरिता या ग्रंथाचा उपयोग व्हावा हीच अपेक्षा.
          </p>
        </footer>
      </main>
    </div>
  );
}
