import { MapPin, Phone, Mail, Instagram, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">🏛️</span>
              </div>
              <h5 className="text-white font-bold">شهرداری مراغه</h5>
            </div>
            <p className="text-sm leading-relaxed">
              سامانه یکپارچه خدماترسانی شهری، مدیریت املاک و عوارض برای شهروندان عزیز مراغه
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h6 className="text-white font-semibold mb-4">لینک‌های مفید</h6>
            <ul className="space-y-2">
              {['صفحه اصلی', 'درباره ما', 'خدمات', 'تماس با ما'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-blue-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h6 className="text-white font-semibold mb-4">پشتیبانی</h6>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm">تلفن پشتیبانی</div>
                  <div className="text-sm font-semibold text-white">۰۴۱-۳۷۲۰۷۱۰۴</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm">ایمیل</div>
                  <div className="text-sm font-semibold text-white">info@maragheh.ir</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h6 className="text-white font-semibold mb-4">آدرس</h6>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm leading-relaxed">
                آذربایجان شرقی، واحد فناوری اطلاعات شهرداری مراغه<br />
                انتهای خیابان شهید بهشتی، خانه پایداری به سمت برکه به شهران
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm">
            وب‌سایت: <a href="http://www.maragheh.ir" className="text-blue-400 hover:text-blue-300 transition-colors">www.maragheh.ir</a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm">شبکه‌های اجتماعی:</span>
            <div className="flex gap-2">
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-slate-500 mt-8">
          © ۱۴۰۵ شهرداری مراغه. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
