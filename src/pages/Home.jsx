import { useState } from "react";
import Button from "../components/common/Button";
import marketImage from "../assets/imgi_2_navigation-upsell.png";
import heroImage from "../assets/imgi_7_Hero__4_.png";
import powerfulToolsImage from "../assets/poweful designtoolsimage.png";
import zeroFeesImage from "../assets/zero_fees.png";
import countlessWaysImage from "../assets/countless ways to earn crypto.png";
import learnCardOne from "../assets/newtocrypto(can crypto reall repalce you bank account).png";
import learnCardTwo from "../assets/new to dryto(usdc the digtaldollar).png";
import learnCardThree from "../assets/new to cryto(when is the best time to invest in crypto).png";
import takeControlImage from "../assets/take controll of your money.png";
import bitcoinIcon from "../assets/bitcoin.png";
import ethereumIcon from "../assets/etherum.png";
import tetherIcon from "../assets/tether.png";
import bnbIcon from "../assets/bnb.png";
import usdcIcon from "../assets/usdc.png";

function Home() {
  const [expandedCards, setExpandedCards] = useState({});

  const cryptoBasicsCards = [
    {
      id: "usdc",
      image: learnCardTwo,
      alt: "USDC digital dollar",
      title: "USDC: The digital dollar for the global crypto economy",
      description:
        "Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more equitable. We co-founded the Centre Consortium in 2018 to invest in the build of USDC, and since then it has become the second largest stablecoin by market capitalization.",
      withMoneyBadge: true,
      maxPreviewChars: 150,
    },
    {
      id: "bank",
      image: learnCardOne,
      alt: "Crypto and bank account",
      title: "Can crypto really replace your bank account?",
      description:
        "If you’re a big enough fan of crypto, you’ve probably heard the phrase “be your own bank” or the term “bankless” — the idea being that crypto can offer more control over your financial future than traditional finance. But how much of your financial life really can be accomplished via crypto?",
      withMoneyBadge: false,
      maxPreviewChars: 150,
    },
    {
      id: "timing",
      image: learnCardThree,
      alt: "Best time to invest",
      title: "When is the best time to invest in crypto?",
      description:
        "Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, creating a plan and staying consistent can help you manage risk over time.",
      withMoneyBadge: false,
      maxPreviewChars: 150,
    },
  ];

  const toggleCard = (cardId) => {
    setExpandedCards((current) => ({ ...current, [cardId]: !current[cardId] }));
  };

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -left-24 top-[-60px] h-60 w-60 rounded-full bg-[#0052ff1f] blur-3xl" />
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="order-1 motion-safe:animate-[fadeUp_0.6s_ease-out] lg:order-2">
            <h1 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-7xl lg:text-8xl">
              The future of
              <br />
              finance is here.
            </h1>
            <p className="mt-5 max-w-xl text-2xl text-slate-700 sm:text-3xl">
              Trade crypto and more on a platform you can trust.
            </p>
            <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="satoshi@nakamoto.com"
                className="h-14 flex-1 rounded-xl border border-[#c5ccd8] bg-white px-4 text-lg text-slate-700 outline-none ring-[#0052ff] placeholder:text-slate-500 focus:ring-2"
              />
              <Button to="/signup" className="h-14 px-10 text-2xl sm:text-xl">
                Sign up
              </Button>
            </div>
          </div>

          <div className="order-2 motion-safe:animate-[fadeUp_0.8s_ease-out] lg:order-1">
            <img
              src={heroImage}
              alt="Coinbase hero"
              className="w-full rounded-[2.2rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f1f3f6]">
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="mt-6 text-2xl text-slate-600 sm:text-3xl">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <Button className="mt-8 bg-black hover:bg-slate-900">See more assets</Button>
          </div>
          <div>
            <div className="rounded-[2rem] bg-[#04070d] p-6 text-white shadow-2xl">
              <div className="mb-6 flex items-center gap-6 text-sm font-semibold text-slate-300">
                <span className="rounded-full bg-[#1d2430] px-4 py-2">Tradable</span>
                <span>Top gainers</span>
                <span>New on Coinbase</span>
              </div>

              <div className="space-y-5">
                {[
                  {
                    name: "Bitcoin",
                    price: "GHS 723,418.69",
                    change: "↙ 1.03%",
                    down: true,
                    icon: bitcoinIcon,
                  },
                  {
                    name: "Ethereum",
                    price: "GHS 20,912.85",
                    change: "↙ 1.98%",
                    down: true,
                    icon: ethereumIcon,
                  },
                  {
                    name: "Tether",
                    price: "GHS 10.77",
                    change: "↗ 0.01%",
                    down: false,
                    icon: tetherIcon,
                  },
                  {
                    name: "BNB",
                    price: "GHS 6,619.98",
                    change: "↙ 1.67%",
                    down: true,
                    icon: bnbIcon,
                  },
                  { name: "XRP", price: "GHS 14.49", change: "↙ 1.25%", down: true, icon: null },
                  {
                    name: "USDC",
                    price: "GHS 10.77",
                    change: "--",
                    down: false,
                    icon: usdcIcon,
                  },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {item.icon ? (
                        <img src={item.icon} alt={item.name} className="h-8 w-8 rounded-full" />
                      ) : (
                        <span className="h-8 w-8 rounded-full bg-slate-500" />
                      )}
                      <span className="text-3xl font-medium sm:text-4xl">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-medium sm:text-4xl">{item.price}</p>
                      <p
                        className={`text-xl ${
                          item.change === "--"
                            ? "text-slate-400"
                            : item.down
                              ? "text-rose-400"
                              : "text-emerald-400"
                        }`}
                      >
                        {item.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <img
              src={powerfulToolsImage}
              alt="Advanced tools"
              className="w-full rounded-[2rem] object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Powerful tools, designed for the advanced trader.
            </h2>
            <p className="mt-6 text-2xl text-slate-600 sm:text-3xl">
              Powerful analytical tools with the safety and security of Coinbase deliver the
              ultimate trading experience.
            </p>
            <Button className="mt-8 bg-black hover:bg-slate-900">Start trading</Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex rounded-xl border border-[#d8dde7] px-3 py-1 text-lg font-semibold text-slate-500">
              COINBASE ONE
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Zero trading fees, more rewards.
            </h2>
            <p className="mt-6 text-2xl text-slate-600 sm:text-3xl">
              Get more out of crypto with one membership: zero trading fees, boosted rewards,
              priority support, and more.
            </p>
            <Button className="mt-8 bg-black hover:bg-slate-900">Claim free trial</Button>
          </div>
          <div className="rounded-[2.5rem] bg-[#eceff4] p-6">
            <img src={zeroFeesImage} alt="Coinbase one" className="w-full rounded-[2rem] object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div className="order-2 rounded-[2.5rem] bg-[#eceff4] p-6 lg:order-1">
            <img src={countlessWaysImage} alt="Base app" className="w-full rounded-[2rem] object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="inline-flex rounded-xl border border-[#d8dde7] px-3 py-1 text-lg font-semibold text-slate-500">
              BASE APP
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Countless ways to earn crypto with the Base App.
            </h2>
            <p className="mt-6 text-2xl text-slate-600 sm:text-3xl">
              An everything app to trade, create, discover, and chat, all in one place.
            </p>
            <Button className="mt-8 bg-black hover:bg-slate-900">Learn more</Button>
          </div>
        </div>
      </section>

      <section className="bg-[#f1f3f6]">
        <div className="mx-auto w-full max-w-[1260px] px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <h2 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-7xl">
              New to crypto?
              <br />
              Learn some
              <br />
              crypto basics
            </h2>
            <div>
              <p className="text-2xl text-slate-600 sm:text-3xl">
                Beginner guides, practical tips, and market updates for first-timers, experienced
                investors, and everyone in between.
              </p>
              <Button className="mt-8 bg-black hover:bg-slate-900">Read More</Button>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {cryptoBasicsCards.map((card) => {
              const isExpanded = Boolean(expandedCards[card.id]);
              const preview =
                card.description.length > card.maxPreviewChars
                  ? `${card.description.slice(0, card.maxPreviewChars).trim()}...`
                  : card.description;

              return (
                <article key={card.id} className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
                  <img src={card.image} alt={card.alt} className="h-52 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {card.withMoneyBadge && (
                        <span className="mr-2 inline-flex items-center gap-1 align-middle text-base text-slate-700">
                          (
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2563eb] text-sm text-white">
                            $
                          </span>
                          )
                        </span>
                      )}
                      {card.title}
                    </h3>
                    <p className="mt-3 text-lg text-slate-600">
                      {isExpanded ? card.description : preview}
                    </p>
                    {card.description.length > card.maxPreviewChars && (
                      <button
                        type="button"
                        onClick={() => toggleCard(card.id)}
                        className="mt-3 text-sm font-semibold text-[#0052ff] hover:underline"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f1f3f6]">
        <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-7xl">
              Take control
              <br />
              of your money
            </h2>
            <p className="mt-6 text-2xl text-slate-700 sm:text-3xl">
              Start your portfolio today and discover crypto
            </p>
            <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="satoshi@nakamoto.com"
                className="h-14 flex-1 rounded-xl border border-[#c5ccd8] bg-white px-4 text-lg text-slate-700 outline-none ring-[#0052ff] placeholder:text-slate-500 focus:ring-2"
              />
              <Button to="/signup" className="h-14 px-10 text-2xl sm:text-xl">
                Sign up
              </Button>
            </div>
          </div>

          <div>
            <img
              src={takeControlImage}
              alt="Take control"
              className="w-full rounded-[2rem] object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
