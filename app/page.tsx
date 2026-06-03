import content from '../content.json'

interface MenuItem {
  name: string
  desc: string
  price: string
}

interface Hours {
  weekday: string
  weekend: string
  holiday: string
}

interface Contact {
  phone: string
  instagram: string
}

interface Content {
  businessName: string
  tagline: string
  about: string
  menus: MenuItem[]
  hours: Hours
  address: string
  contact: Contact
}

const data = content as Content

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Nav */}
      <nav
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="sticky top-0 z-50 shadow-md"
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-white font-bold text-xl tracking-tight">
            {data.businessName}
          </span>
          <div className="flex gap-6 text-sm">
            <a href="#menu" className="text-white/80 hover:text-white transition-colors">메뉴</a>
            <a href="#hours" className="text-white/80 hover:text-white transition-colors">운영정보</a>
            <a href="#contact" className="text-white/80 hover:text-white transition-colors">찾아오기</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-24 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {data.businessName}
          </h1>
          <p className="text-xl md:text-2xl text-white/85 max-w-xl mx-auto">
            {data.tagline}
          </p>
          <a
            href="#menu"
            style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
            className="inline-block mt-10 px-8 py-3 rounded-full font-semibold text-base hover:opacity-90 transition-opacity"
          >
            메뉴 보기
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-2xl md:text-3xl font-bold mb-6"
          >
            소개
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            {data.about}
          </p>
        </div>
      </section>

      {/* Menus */}
      <section id="menu" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            메뉴
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.menus.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
              >
                <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.desc}</p>
                <span
                  style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
                  className="self-start px-3 py-1 rounded-full text-sm font-semibold"
                >
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Address */}
      <section id="hours" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            운영정보
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hours table */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">영업시간</h3>
              <table className="w-full text-sm text-gray-600">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 font-medium text-gray-700 w-24">평일</td>
                    <td className="py-2">{data.hours.weekday}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 font-medium text-gray-700">주말</td>
                    <td className="py-2">{data.hours.weekend}</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium text-gray-700">공휴일</td>
                    <td className="py-2">{data.hours.holiday}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">오시는 길</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{data.address}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-2xl md:text-3xl font-bold mb-10"
          >
            찾아오기
          </h2>
          <div className="flex flex-col items-center gap-4">
            {data.contact.phone && (
              <a
                href={`tel:${data.contact.phone}`}
                style={{ color: 'var(--color-primary)' }}
                className="text-lg font-semibold hover:underline"
              >
                {data.contact.phone}
              </a>
            )}
            {data.contact.instagram && (
              <a
                href={`https://instagram.com/${data.contact.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)' }}
                className="text-base hover:underline"
              >
                @{data.contact.instagram.replace('@', '')}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-8 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/70 text-sm">
            © {new Date().getFullYear()} {data.businessName}. All rights reserved.
          </p>
          <p className="text-white/40 text-xs mt-2">
            Powered by Smartact Template
          </p>
        </div>
      </footer>
    </div>
  )
}
