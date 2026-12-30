import {
  Video,
  PlayCircle,
  BookOpen,
  GraduationCap,
  Building2,
  Scale,
  ExternalLink,
  Users,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { CTABanner } from "@/components/common/CTABanner";
import { siteConfig } from "@/config/siteConfig";
import { YouTubeIcon, InstagramIcon } from "@/components/common/Icons";
import { useLatestYouTubeVideos } from "@/hooks/useLatestYouTubeVideos";

export function CACouple() {
  const missions = [
    {
      icon: <BookOpen className="w-6 h-6 text-gold" />,
      title: "Promote Financial Literacy",
      desc: "Demystifying balance sheets, tax returns, and banking criteria for non-finance founders.",
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-gold" />,
      title: "Simplify Taxation & Compliance",
      desc: "Breaking down complex CBDT and GST notifications into practical, step-by-step guidance.",
    },
    {
      icon: <Building2 className="w-6 h-6 text-gold" />,
      title: "Educate Entrepreneurs on Regulations",
      desc: "Guiding micro and small businesses through statutory deadlines and risk-free documentation.",
    },
    {
      icon: <Scale className="w-6 h-6 text-gold" />,
      title: "Encourage Ethical Financial Practices",
      desc: "Advocating for transparent books, legitimate tax deductions, and sustainable compliance habits.",
    },
  ];

  const { videos: videoList, isLoading: isVideosLoading } =
    useLatestYouTubeVideos(siteConfig.theCaCouple.youtubeChannelId, 3);

  return (
    <div className="pt-[calc(72px+env(safe-area-inset-top))] sm:pt-[calc(80px+env(safe-area-inset-top))] lg:pt-[calc(96px+env(safe-area-inset-top))] min-h-screen bg-warmwhite pb-12 sm:pb-16">
      <SEO
        title="The CA Couple | Financial Awareness & Education"
        description="The CA Couple is an initiative by CA Deepika Awasthi and CA Satyam Gupta to promote financial literacy, simplify taxation, and empower entrepreneurs across India."
      />

      {/* Hero */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden bg-navy text-white text-center">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-gold mb-5 sm:mb-6 border border-gold/30">
            <Video size={16} className="shrink-0" /> Knowledge-Sharing Platform
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 tracking-tight leading-tight">
            The CA Couple — Let's Grow Your Finances Together
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            A dedicated awareness platform founded by CA Deepika Awasthi and CA Satyam Gupta to simplify taxation, compliance, and wealth creation for everyone.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-[#FF0000] hover:bg-[#CC0000] text-white font-bold shadow-lg transition-transform hover:scale-105 h-12 px-6 sm:px-7"
            >
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 text-white"
              >
                <YouTubeIcon className="w-5 h-5 fill-current shrink-0" />
                <span>Subscribe on YouTube</span>
                <ExternalLink size={15} className="opacity-80 shrink-0" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-95 text-white font-bold shadow-lg transition-transform hover:scale-105 h-12 px-6 sm:px-7 border-0"
            >
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 text-white"
              >
                <InstagramIcon className="w-5 h-5 fill-current shrink-0" />
                <span>Follow on Instagram</span>
                <ExternalLink size={15} className="opacity-80 shrink-0" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Initiative */}
      <section className="py-12 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-14 shadow-sm border border-border">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-semibold uppercase tracking-wider mb-3 border border-gold/25">
                Our Purpose
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-3 sm:mb-4">
                About The Initiative
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                Alongside our professional practice, we operate 'The CA Couple' as our contribution toward informed financial decision-making. We believe that when business owners understand their numbers and tax regulations, their businesses grow sustainably and ethically.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {missions.map((mission, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 sm:gap-4 bg-warmwhite/60 p-4 sm:p-6 rounded-2xl border border-border/60 hover:border-gold/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    {mission.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-base mb-1">
                      {mission.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {mission.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Featured Videos */}
      <section className="py-12 md:py-16 bg-white border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FF0000]/10 flex items-center justify-center text-[#FF0000]">
                <Video size={28} />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                  Latest Videos &amp; Shorts
                </h2>
                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-0.5">
                  <Users size={14} className="text-gold-dark" />
                  <span>1.63K+ Subscribers • 380+ Practical Videos</span>
                </p>
              </div>
            </div>

            <Button
              asChild
              className="w-full sm:w-auto bg-[#FF0000] hover:bg-[#CC0000] text-white font-semibold"
            >
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <span>View All on YouTube</span>
                <ExternalLink size={15} />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {isVideosLoading
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col rounded-2xl overflow-hidden bg-warmwhite border border-border shadow-sm animate-pulse"
                    aria-hidden="true"
                  >
                    <div className="aspect-video bg-navy/10" />
                    <div className="p-5 flex flex-col gap-3">
                      <div className="h-4 bg-navy/10 rounded w-11/12" />
                      <div className="h-4 bg-navy/10 rounded w-2/3" />
                      <div className="h-3 bg-navy/10 rounded w-1/3 mt-2" />
                    </div>
                  </div>
                ))
              : videoList.map((video, idx) => (
                  <a
                    key={video.id}
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl overflow-hidden bg-warmwhite border border-border shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="aspect-video bg-navy/10 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center bg-navy/20 group-hover:bg-transparent transition-colors z-10">
                        <PlayCircle className="w-12 h-12 text-white opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all drop-shadow-md" />
                      </div>
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        loading="lazy"
                        width={480}
                        height={270}
                        onError={(e) => {
                          const img = e.currentTarget;
                          const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                          if (img.src !== fallback) {
                            img.src = fallback;
                          }
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {idx === 0 && (
                        <div className="absolute top-3 left-3 z-10 bg-[#FF0000] text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">
                          Latest
                        </div>
                      )}
                      <div className="absolute top-3 right-3 z-10 bg-black/70 backdrop-blur-sm text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                        {video.isShort ? "Short" : "Video"}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-bold text-navy group-hover:text-gold-dark transition-colors line-clamp-2 text-base leading-snug mb-2">
                        {video.title}
                      </h3>
                      {video.formattedDate && (
                        <p className="text-xs text-muted-foreground mt-auto inline-flex items-center gap-1.5">
                          <Calendar size={12} className="shrink-0" />
                          <span>{video.formattedDate}</span>
                        </p>
                      )}
                    </div>
                  </a>
                ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CTABanner
        heading="Have a question inspired by our videos?"
        subtext="Get customized, professional tax and compliance assistance from CA Deepika Awasthi and CA Satyam Gupta."
        buttonText="Get Consultation"
        buttonLink="/contact"
      />
    </div>
  );
}
