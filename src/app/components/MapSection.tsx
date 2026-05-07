import { motion } from 'motion/react';
import { MapPin, Navigation as NavigationIcon } from 'lucide-react';

export function MapSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
            موقعیت مکانی
          </span>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            آدرس و موقعیت شهرداری
          </h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            واحد فناوری اطلاعات شهرداری مراغه
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Map Container */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-slate-200 shadow-lg h-[400px] lg:h-[500px] relative group">
            {/* Embedded Map - Using Neshan Map (Iranian Map Service) */}
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=46.2304%2C37.3881%2C46.2704%2C37.4081&layer=mapnik&marker=37.3981%2C46.2504"
              className="w-full h-full"
              style={{ border: 0 }}
              loading="lazy"
              title="نقشه موقعیت شهرداری مراغه"
            />

            {/* Overlay with custom marker */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-slate-900">شهرداری مراغه</div>
                <div className="text-xs text-slate-600">آذربایجان شرقی</div>
              </div>
            </div>

            {/* Direction Button */}
            <motion.a
              href="https://www.google.com/maps/dir//Maragheh,+East+Azerbaijan+Province,+Iran/@37.3981,46.2504,15z"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute bottom-4 right-4 bg-blue-600 text-white px-4 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium"
            >
              <NavigationIcon className="w-5 h-5" />
              مسیریابی
            </motion.a>
          </div>

          {/* Info Cards */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl p-6 border border-blue-200"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">آدرس دفتر مرکزی</h4>
              <p className="text-slate-700 leading-relaxed text-sm">
                آذربایجان شرقی، واحد فناوری اطلاعات شهرداری مراغه، انتهای خیابان شهید بهشتی، خانه پایداری به سمت برکه به شهران
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl p-6 border border-emerald-200"
            >
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🕐</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">ساعات کاری</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">شنبه تا چهارشنبه</span>
                  <span className="font-semibold text-slate-900">۸:۰۰ - ۱۶:۰۰</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">پنج‌شنبه</span>
                  <span className="font-semibold text-slate-900">۸:۰۰ - ۱۲:۰۰</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">جمعه</span>
                  <span className="font-semibold text-red-600">تعطیل</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-violet-50 to-violet-100/50 rounded-2xl p-6 border border-violet-200"
            >
              <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">تماس سریع</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-slate-600">تلفن: </span>
                  <span className="font-semibold text-slate-900">۰۴۱-۳۷۲۰۷۱۰۴</span>
                </div>
                <div>
                  <span className="text-slate-600">فکس: </span>
                  <span className="font-semibold text-slate-900">۰۴۱-۳۷۲۰۷۱۰۴</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
