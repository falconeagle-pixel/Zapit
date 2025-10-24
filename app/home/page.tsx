"use client";

export default function Page() {
  return (
    <main className="min-h-dvh bg-[#f6f7fb] text-slate-900">
      <div className="mx-auto w-full max-w-[920px] px-4 py-6 pb-24">
        {/* Balance card */}
        <section className="rounded-3xl bg-[#2e6ae6] text-white shadow-lg p-5 sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm/5 opacity-90">Hey</div>
              <div className="font-semibold">enthusiastic_ivory</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-xl bg-white/15 h-9 w-9 grid place-items-center">
                🏔️
              </button>
              <button className="rounded-xl bg-white/15 h-9 w-9 grid place-items-center">
                ⚙️
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-6 items-end">
            <div>
              <div className="text-sm/5 opacity-90">Balance</div>
              <div className="text-3xl font-bold tracking-tight mt-1">₹ 0</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <button className="h-12 rounded-2xl bg-white/15 backdrop-blur text-white font-semibold flex items-center justify-center gap-2">
              <span>Receive</span> <span>⬇️</span>
            </button>
            <button className="h-12 rounded-2xl bg-white/15 backdrop-blur text-white font-semibold flex items-center justify-center gap-2">
              <span>Send</span> <span>✈️</span>
            </button>
          </div>
        </section>

        {/* Featured carousel card (single static slide here) */}
        <section className="mt-6">
          <div className="rounded-2xl bg-gradient-to-br from-[#2e6ae6] to-[#1449c7] text-white p-5 shadow-md">
            <div className="text-lg font-semibold">Try the P2P Exchange</div>
            <p className="mt-1 text-white/85 text-sm max-w-[46ch]">
              Get BCH, USDT, ETH, MATIC & AVAX at competitive rates worldwide
            </p>
            <div className="mt-4">
              <button className="rounded-xl bg-white text-[#1e40af] text-sm font-semibold px-4 h-10">
                Trade Now
              </button>
            </div>
          </div>
        </section>

        {/* Wallet section */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold text-slate-600">Wallet</h3>
          <div className="mt-3 grid grid-cols-4 gap-4 max-sm:grid-cols-2">
            {[
              { label: "Assets", icon: "🟢" },
              { label: "NFTs", icon: "🧩" },
              { label: "Transactions", icon: "🔄" },
              { label: "Rewards", icon: "🏆" },
            ].map((it) => (
              <button
                key={it.label}
                className="rounded-2xl bg-white shadow-sm px-3 py-4 flex flex-col items-center gap-2"
              >
                <div className="h-11 w-11 grid place-items-center rounded-xl bg-blue-50 text-[20px]">
                  {it.icon}
                </div>
                <div className="text-xs text-slate-600">{it.label}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Services section */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold text-slate-600">Services</h3>
          <div className="mt-3 grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            {[
              { title: "P2P Exchange", icon: "👥" },
              { title: "Gift Cards", icon: "🎁" },
              { title: "Instant", icon: "⚡" },
              { title: "Coin", icon: "🪙" },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white p-5 shadow-sm flex items-center gap-4"
              >
                <div className="h-11 w-11 grid place-items-center rounded-xl bg-blue-50 text-[18px]">
                  {card.icon}
                </div>
                <div>
                  <div className="font-medium">{card.title}</div>
                  <div className="text-sm text-slate-500">Tap to explore</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky bottom Scan QR */}
      <div className="fixed inset-x-0 bottom-4 z-40">
        <div className="mx-auto max-w-[920px] px-4">
          <button className="mx-auto block h-12 rounded-full bg-[#2e6ae6] px-6 text-white font-semibold shadow-lg">
            Scan QR
          </button>
        </div>
      </div>
    </main>
  );
}
