import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { useI18n } from "../../app/providers/i18nContext"
import { RENTAL_GEAR } from "./classesData"

const getRate = (item, period) =>
  item.rates.find(({ labelKey }) => labelKey.endsWith(`.${period}`))?.price ?? "-"

function RentGear() {
  const { t } = useI18n()

  return (
    <section id="rent-gear" className="relative scroll-mt-24 bg-gradient-to-b from-[#0f2e2c] to-[#0A0F14] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-16 max-w-4xl text-center sm:mb-20"
      >
        <h2 className="text-2xl font-bold tracking-[0.2em] sm:text-3xl md:text-4xl lg:text-5xl">
          {t("serviceCopy.rentGear.introTitle")}
        </h2>
        <p className="mt-4 text-sm font-semibold tracking-widest uppercase text-[#DEFF9A]">
          {t("serviceCopy.rentGear.heroTagline")}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-white/70 sm:text-base md:text-lg">
          {t("serviceCopy.rentGear.introText")}
        </p>
      </motion.div>

      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#0c2523] border border-white/10 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm sm:text-base whitespace-nowrap">
            <thead className="bg-[#DEFF9A]/10 text-[#DEFF9A]">
              <tr>
                <th className="px-6 py-5 font-semibold">{t("classes.rentGear.table.equipment")}</th>
                <th className="px-6 py-5 font-semibold">{t("classes.rentGear.table.oneHour")}</th>
                <th className="px-6 py-5 font-semibold">{t("classes.rentGear.table.oneDay")}</th>
                <th className="px-6 py-5 font-semibold">{t("classes.rentGear.table.threeDays")}</th>
                <th className="px-6 py-5 font-semibold">{t("classes.rentGear.table.sevenDays")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {RENTAL_GEAR.map((item, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="hover:bg-white/5 transition"
                >
                  <td className="px-6 py-5 font-medium">{t(item.titleKey)}</td>
                  <td className="px-6 py-5 text-white/80">{getRate(item, "oneHour")}</td>
                  <td className="px-6 py-5 text-white/80">{getRate(item, "oneDay")}</td>
                  <td className="px-6 py-5 text-white/80">{getRate(item, "threeDays")}</td>
                  <td className="px-6 py-5 text-white/80">{getRate(item, "sevenDays")}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Builder CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mx-auto mt-16 max-w-2xl text-center"
      >
        <p className="mb-5 text-sm text-white/60 sm:text-base">
          {t("serviceCopy.rentGear.builderNote")}
        </p>
        <Link
          to="/build"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#DEFF9A] px-8 py-3 font-bold text-[#0A0F14] transition hover:bg-white"
        >
          {t("serviceCopy.rentGear.builderCta")}
        </Link>
      </motion.div>
    </section>
  )
}

export default RentGear
