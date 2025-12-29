import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Sparkles,
  Target,
  Zap,
  Shield,
  BarChart3,
  Bot,
  CheckCircle,
  Star,
  Users,
  Radar,
} from "lucide-react";

async function LandingPage() {
  // Redirect if already logged in
  const session = await getServerSession(authOptions);
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Gradient */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <Link href="/" className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-purple-500">
            <Radar className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl">ATS Radar</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/auth/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Giriş Yap
          </Link>
          <Link
            href="/auth/register"
            className="inline-flex items-center justify-center h-10 px-6 rounded-lg bg-gradient-to-r from-primary via-purple-500 to-pink-500 text-white text-sm font-medium shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Ücretsiz Başla
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-16 pb-24 md:px-12 lg:px-24 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">
              Google Gemini AI Destekli
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            CV&apos;niz{" "}
            <span className="gradient-text">Radara Takılmasın</span>,<br />
            Mülakata Dönüşsün!
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            CV&apos;nizi ve iş ilanını yükleyin. Anında ATS uyumluluk puanı,
            eksik anahtar kelime analizi ve kişiselleştirilmiş öneriler alın.
            Mülakat şansınızı artırın!
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-gradient-to-r from-primary via-purple-500 to-pink-500 text-white font-medium shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98] text-lg"
            >
              Ücretsiz Analiz Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center h-12 px-8 rounded-xl border border-border hover:bg-muted transition-colors font-medium"
            >
              Nasıl Çalışır?
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-purple-500 border-2 border-background flex items-center justify-center text-white text-xs font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>
                <strong className="text-foreground">10.000+</strong> kullanıcı
              </span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="ml-1">
                <strong className="text-foreground">4.9</strong> ortalama puan
              </span>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="mt-16 max-w-5xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="relative rounded-2xl border bg-card/50 backdrop-blur-xl overflow-hidden shadow-2xl shadow-primary/10">
            {/* Mock Dashboard */}
            <div className="p-6 border-b flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 h-8 rounded-lg bg-muted/50" />
            </div>
            <div className="p-8 grid md:grid-cols-2 gap-8">
              {/* Score Circle */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg
                    className="w-full h-full transform -rotate-90"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-muted/20"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray="283"
                      strokeDashoffset="56"
                    />
                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-emerald-500">
                      85
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ATS Puanı
                    </span>
                  </div>
                </div>
              </div>
              {/* Keywords */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span className="font-medium text-sm">Eşleşen Yetenekler</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["React", "TypeScript", "Node.js", "AWS", "Agile"].map(
                      (skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-500 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-red-500" />
                    <span className="font-medium text-sm">Eklenecek Anahtar Kelimeler</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Docker", "CI/CD", "Liderlik"].map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 rounded-full bg-red-500/20 text-red-500 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-24 md:px-12 lg:px-24 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Öne Çıkmanız İçin{" "}
              <span className="gradient-text">Gereken Her Şey</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Yapay zekamız CV&apos;nizi iş ilanlarıyla analiz ederek gerçekten
              işe yarayan öneriler sunar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "ATS Puan Analizi",
                description:
                  "CV'nizin iş gereksinimleriyle ne kadar uyumlu olduğunu gösteren anlık skor alın.",
              },
              {
                icon: Zap,
                title: "Anahtar Kelime Optimizasyonu",
                description:
                  "İş ilanındaki eksik anahtar kelimeleri keşfedin ve CV'nize ekleyin.",
              },
              {
                icon: BarChart3,
                title: "Detaylı Analiz",
                description:
                  "Yetenekleriniz, deneyiminiz ve formatınızın gereksinimlerle nasıl karşılaştırıldığını görün.",
              },
              {
                icon: Bot,
                title: "AI Kariyer Danışmanı",
                description:
                  "Profilinize göre kişiselleştirilmiş kariyer tavsiyeleri için AI asistanımızla sohbet edin.",
              },
              {
                icon: Shield,
                title: "Güvenli ve Gizli",
                description:
                  "Verileriniz şifrelenir ve asla paylaşılmaz. Hesabınızı istediğiniz zaman silebilirsiniz.",
              },
              {
                icon: Users,
                title: "Başvuru Geçmişi",
                description:
                  "Tüm geçmiş analizlerinizi takip edin ve zaman içindeki gelişiminizi görün.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 py-24 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nasıl <span className="gradient-text">Çalışır?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              İş başvurularınızı optimize etmek için üç basit adım
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "CV'nizi Yükleyin",
                description:
                  "PDF özgeçmişinizi yükleyin. Yapay zekamız yeteneklerinizi, deneyiminizi ve eğitiminizi otomatik olarak çıkaracaktır.",
              },
              {
                step: "02",
                title: "İş İlanını Yapıştırın",
                description:
                  "Başvurmak istediğiniz iş ilanını kopyalayıp yapıştırın. Her gereksinimi analiz ederiz.",
              },
              {
                step: "03",
                title: "Puanınızı Alın",
                description:
                  "Eşleşmenizi nasıl artıracağınıza dair detaylı önerilerle birlikte anlık ATS puanınızı alın.",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                {index < 2 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-primary/20 to-purple-500/20 border border-primary/30 mb-6">
                    <span className="text-3xl font-bold gradient-text">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-24 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-purple-500 to-pink-500 p-12 text-center text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_white_0.5px,_transparent_0.5px)] bg-[length:16px_16px] opacity-20" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Hayalinizdeki İşe Hazır mısınız?
              </h2>
              <p className="text-white/80 max-w-xl mx-auto mb-8">
                ATS Radar ile başvurularını optimize eden binlerce iş arayana
                katılın. Başlamak tamamen ücretsiz!
              </p>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-white text-primary font-medium shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Ücretsiz Başla
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 md:px-12 lg:px-24 border-t">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-purple-500">
              <Radar className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">ATS Radar</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 ATS Radar. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Gizlilik
            </Link>
            <Link
              href="/terms-of-service"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Şartlar
            </Link>
            <Link
              href="/cookie-policy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Çerezler
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

