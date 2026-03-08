"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_15%,rgba(255,158,192,0.25),transparent_55%),_radial-gradient(circle_at_85%_10%,rgba(132,120,255,0.18),transparent_55%),_linear-gradient(180deg,rgba(255,255,255,0.95),rgba(247,248,253,0.95))]">
      <div className="relative min-h-screen overflow-hidden bg-[#F7F8FD] px-4 py-12 sm:px-8">
        {/* Background decorative blurs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,193,232,0.5),transparent_65%)] blur-2xl"></div>
        <div className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(132,120,255,0.45),transparent_60%)] blur-3xl"></div>
        <div className="pointer-events-none absolute left-1/2 bottom-0 h-72 w-72 -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,214,150,0.45),transparent_55%)] blur-3xl"></div>

        <div className="relative mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center gap-12">
          {/* Header Section */}
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3 rounded-3xl border border-white/60 bg-white/80 p-3 shadow-sm backdrop-blur">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6C5DD3] to-[#A2A5FF] text-lg font-semibold text-white">
                M
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8C93B2]">
                  Welcome to
                </p>
                <p className="text-xl font-semibold text-[#1F2A55]">Magma Studio Portal</p>
              </div>
            </div>
            <div className="rounded-3xl border border-white/60 bg-white/75 px-5 py-3 text-sm font-semibold text-[#6F7696] shadow-sm backdrop-blur">
              Turning creative workflow into a playful ritual.
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left Panel - Designer HQ */}
            <section className="relative overflow-hidden rounded-[32px] border border-white/60 bg-white/65 p-8 shadow-[0_35px_80px_-45px_rgba(31,42,85,0.6)] backdrop-blur-xl sm:p-10">
              <div className="pointer-events-none absolute -right-24 top-10 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.5),transparent_70%)] blur-2xl"></div>
              <div className="pointer-events-none absolute left-16 bottom-0 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(157,206,255,0.45),transparent_65%)] blur-2xl"></div>

              <div className="relative space-y-8 text-[#1F2A55]">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#EEF2FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.45em] text-[#3D5AFE]">
                  Designer HQ
                </div>
                <h1 className="text-2xl font-semibold leading-snug sm:text-4xl">
                  Manage projects, track designer momentum, and approve work in one vibrant space.
                </h1>
                <p className="text-sm leading-relaxed text-[#6F7696]">
                  Magma wraps planning, production, and performance insights into a playful, glassy interface.
                  Pick a role below to jump in with demo credentials.
                </p>
                <div className="rounded-3xl border border-white/65 bg-white/75 p-4 text-sm text-[#1F2A55] shadow-inner">
                  <p className="text-sm font-semibold text-[#1F2A55]">
                    Try the experience instantly with demo roles for management, planners, designers, and sales.
                  </p>
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#E2E6F4] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#3D5AFE] shadow-sm transition hover:-translate-y-0.5 hover:border-[#C5CDF8] hover:bg-[#F4F6FB]"
                  >
                    Quick login presets
                  </button>
                </div>
              </div>
            </section>

            {/* Right Panel - Login Form */}
            <section className="relative rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_35px_80px_-45px_rgba(31,42,85,0.55)] backdrop-blur-xl sm:p-10">
              <div className="pointer-events-none absolute -top-10 right-10 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_center,rgba(193,216,255,0.55),transparent_60%)] blur-2xl"></div>

              <div className="relative space-y-8">
                <header className="space-y-2 text-center">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#F3F4FF] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#3D5AFE]">
                    Sign in
                  </span>
                  <h2 className="text-2xl font-semibold text-[#1F2A55]">
                    Step into your creative cockpit
                  </h2>
                  <p className="text-sm text-[#6F7696]">
                    Use your Magma account or pick a demo role from the presets.
                  </p>
                </header>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label htmlFor="username" className="text-sm font-semibold text-[#1F2A55]">
                      Username
                    </label>
                    <div className="relative">
                      <input
                        id="username"
                        type="text"
                        required
                        placeholder="Enter your username"
                        className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm font-semibold text-[#1F2A55] shadow-inner outline-none transition focus:border-[#C5CDF8] focus:ring-2 focus:ring-[#E2E7FF]"
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-[0.3em] text-[#C5CDF8]">
                        Username
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-semibold text-[#1F2A55]">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type="password"
                        required
                        placeholder="Enter your password"
                        className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm font-semibold text-[#1F2A55] shadow-inner outline-none transition focus:border-[#C5CDF8] focus:ring-2 focus:ring-[#E2E7FF]"
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-[0.3em] text-[#C5CDF8]">
                        ••••••
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#6F7696]">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-[#C5CDF8] text-[#3D5AFE] focus:ring-[#BFC7FF]"
                      />
                      Remember me on this device
                    </label>
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C5CDF8]">
                      Secure
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="group w-full rounded-2xl bg-gradient-to-r from-[#3D5AFE] via-[#8757FF] to-[#FF7AC6] px-4 py-3 text-sm font-semibold text-white shadow-[0_26px_48px_-32px_rgba(61,90,254,0.75)] transition hover:-translate-y-0.5 focus:outline-none disabled:opacity-60 disabled:shadow-none"
                  >
                    Log in and explore
                  </button>
                </form>

                <button
                  type="button"
                  className="w-full rounded-2xl border border-[#E2E6F4] bg-white/80 px-4 py-3 text-sm font-semibold text-[#3D5AFE] shadow-inner transition hover:-translate-y-0.5 hover:border-[#C5CDF8] hover:bg-[#F4F6FB]"
                >
                  Open quick login presets
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
