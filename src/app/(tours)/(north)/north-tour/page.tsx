                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>Approx. 8 hours</T>
                      </span>
                    </div>
                    <div className="flex min-h-[65px] flex-col items-center justify-center gap-1 rounded-xl bg-[#eff9f8] px-2 py-2 text-center">
                      <Image src={group} alt="" width={21} height={21} />
                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>1–4 persons</T>
                      </span>
                    </div>
                    <div className="flex min-h-[65px] flex-col items-center justify-center gap-1 rounded-xl bg-[#eff9f8] px-2 py-2 text-center">
                      <Image src={money} alt="" width={21} height={21} />
                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>Private tour</T>
                      </span>
                    </div>
                  </div>

                  {/* Existing starting price retained */}
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#073f43] px-3 py-3 text-white">
                    <div className="min-w-0">
                      <span className="block text-[10px] leading-tight text-white/80">
                        <T>Pricing from</T>
                      </span>
                      <span className="block text-[17px] font-bold leading-tight sm:text-[19px]">
                        Rs 3,000
                      </span>
                    </div>
                    <Link
                      href={card.link}
                      aria-label={`View details and pricing for ${card.shortTitle} in North Mauritius`}
                      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#11c6c1] px-4 py-2.5 text-center text-[11px] font-semibold text-[#073436] shadow-sm transition hover:bg-[#7be4df] sm:text-[12px]"
                    >
                      <T>Get Details &amp; Pricing</T>
                      <span className="ml-1" aria-hidden="true">
                        ›
                      </span>
                    </Link>
                  </div>

                  {/* Destination names remain visible as useful contextual text */}
                  <p className="mt-3 text-[10px] leading-relaxed text-[#718486]">
                    {card.places.map((place, placeIndex) => (
                      <React.Fragment key={place}>
                        {placeIndex > 0 ? " · " : ""}
                        <T>{place}</T>
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Existing site footer: unchanged */}
      <Footer />

      <style>{`
        [data-animate="fade"] {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .6s ease, transform .6s ease;
        }

        [data-animate="fade"].in-view {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          [data-animate="fade"] {
            opacity: 1;
            transform: none;
            transition: none;
          }

          #tours article,
          #tours article img {
            transition: none !important;
          }
        }

        @media (max-width: 768px), (max-height: 700px) {
          [data-animate="fade"] {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </main>
  );
}
