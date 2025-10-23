import { Globe, Users, Shield, GraduationCap, HeadphonesIcon, Sparkles } from "lucide-react"

export default function GlobalOpportunities() {
  const points = [
    {
      title: "Reliable Placement Services",
      desc: "Catering to various industries with precision and expertise worldwide.",
      icon: Users,
      iconColor: "text-blue-600",
    },
    {
      title: "Legal Compliance",
      desc: "Ensuring all documentation meets international standards and regulations.",
      icon: Shield,
      iconColor: "text-emerald-600",
    },
    {
      title: "Pre-Departure Training",
      desc: "Equipping workers with essential skills for success in international markets.",
      icon: GraduationCap,
      iconColor: "text-purple-600",
    },
    {
      title: "Ongoing Support",
      desc: "Providing continuous assistance and guidance to workers overseas.",
      icon: HeadphonesIcon,
      iconColor: "text-orange-600",
    },
  ]

  return (
    <section className="relative p-10  overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-card px-6 py-3 rounded-full mb-6 border border-border animate-pulse-glow">
            <Sparkles className="w-5 h-5 text-[#E91E63] animate-pulse" />
            <span className="text-sm font-medium text-foreground">Global Workforce Solutions</span>
            <Globe className="w-5 h-5 text-[#E91E63] animate-spin" style={{ animationDuration: "15s" }} />
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 mb-6 leading-tight">
            Connecting Talent with Global Opportunities
            <br />
            <span className="text-2xl md:text-3xl text-gray-700 lg:text-4xl font-medium">
              through Tradeliz Limited
            </span>
          </h2>

          <p className="text-lg md:text-xl max-w-4xl text-gray-600 mx-auto mb-5 leading-relaxed">
            Tradeliz Limited provides comprehensive manpower export services, connecting skilled and unskilled workers
            with international employers. We ensure compliance with legal requirements and provide comprehensive support
            to both clients and workers, facilitating seamless international placements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => {
            const IconComponent = point.icon
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl p-8 border border-gray-300 hover:border-secondary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-background to-card rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 border border-border">
                      <IconComponent
                        className={`w-8 h-8 ${point.iconColor} group-hover:scale-110 transition-transform duration-300`}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl text-gray-600 font-bold mb-4">
                    {point.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">{point.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
