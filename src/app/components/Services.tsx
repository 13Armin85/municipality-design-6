import { motion } from 'motion/react';
import {
  Navigation,
  FileText,
  Home,
  Building,
  ShoppingCart,
  Wrench,
  ArrowLeft
} from 'lucide-react';

const services = [
  {
    icon: Navigation,
    title: 'پیگیری درخواست‌ها',
    description: 'در این بخش می‌توانید درخواست‌های خود را پیگیری کنید',
    color: 'from-blue-500 to-blue-600',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    icon: FileText,
    title: 'ثبت درخواست',
    description: 'در این بخش می‌توانید درخواست جدید خود را ثبت کنید',
    color: 'from-emerald-500 to-emerald-600',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    icon: Home,
    title: 'املاک من',
    description: 'در این بخش می‌توانید املاک خود را مشاهده کنید',
    color: 'from-violet-500 to-violet-600',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600'
  },
  {
    icon: Building,
    title: 'وضعیت عقب نظمی ملک',
    description: 'در این بخش می‌توانید وضعیت عقب نظمی ملک خود را بررسی کنید',
    color: 'from-amber-500 to-amber-600',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600'
  },
  {
    icon: ShoppingCart,
    title: 'عوارض صنفی',
    description: 'در این بخش می‌توانید نسبت به پرداخت عوارض صنفی اقدام کنید',
    color: 'from-rose-500 to-rose-600',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600'
  },
  {
    icon: Wrench,
    title: 'عوارض نوسازی',
    description: 'در این بخش می‌توانید نسبت به پرداخت عوارض نوسازی اقدام کنید',
    color: 'from-cyan-500 to-cyan-600',
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600'
  }
];

export function Services() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
            خدمات شهروندی
          </span>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            خدمات آنلاین شهرداری
          </h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            دسترسی آسان و سریع به تمامی خدمات شهری در یک پلتفرم یکپارچه
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className={`w-14 h-14 ${service.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  {service.title}
                </h4>

                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>

                <motion.button
                  whileHover={{ x: -4 }}
                  className="flex items-center gap-2 text-blue-600 font-medium group-hover:gap-3 transition-all"
                >
                  <span>ورود به سرویس</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-center"
        >
          <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">
            نیاز به راهنمایی دارید؟
          </h4>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            تیم پشتیبانی ما آماده است تا در هر مرحله از استفاده از خدمات شهری به شما کمک کند
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-blue-700 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
            >
              تماس با پشتیبانی
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all"
            >
              مشاهده سوالات متداول
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
