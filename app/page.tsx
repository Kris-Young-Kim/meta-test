"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Users, Target, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // 스크롤이 300px 이상 내려가면 플로팅 CTA 표시
      setShowFloatingCTA(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleCTAClick = (source: string) => {
    console.log(`[CTA 클릭] ${source} 버튼 클릭됨`, {
      timestamp: new Date().toISOString(),
      source,
      path: "/get-started",
    })
    // Meta Pixel 이벤트 추적 (있는 경우)
    if (typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("track", "Lead", { content_name: source })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-foreground text-lg hidden sm:inline">Meta Master</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-foreground/80 hover:text-foreground transition text-sm">
                기능
              </a>
              <a href="#benefits" className="text-foreground/80 hover:text-foreground transition text-sm">
                이점
              </a>
              <a href="#pricing" className="text-foreground/80 hover:text-foreground transition text-sm">
                가격
              </a>
            </nav>
            <Link href="/get-started" onClick={() => handleCTAClick("헤더 - 시작하기")}>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">시작하기</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-primary text-sm font-semibold">✨ 메타 광고 완전정복</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-pretty">
              디지털 마케팅으로
              <span className="text-primary"> 수익 극대화</span>하기
            </h1>

            <p className="text-lg text-foreground/70 leading-relaxed max-w-lg text-pretty">
              Facebook, Instagram, Threads에서 효과적인 광고 캠페인을 설계하고 실행하는 방법을 배워보세요. 전문가 수준의
              타겟팅과 최적화 기법을 습득하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/get-started" onClick={() => handleCTAClick("Hero 섹션 - 무료 시작하기")}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base">
                  무료 시작하기 <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                className="h-12 text-base bg-transparent"
                onClick={() => {
                  console.log("[CTA 클릭] Hero 섹션 - 데모 보기 버튼 클릭됨", {
                    timestamp: new Date().toISOString(),
                    source: "Hero 섹션 - 데모 보기",
                  })
                }}
              >
                데모 보기
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground/80">1,000+ 수료생</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground/80">평균 45% ROAS 증가</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="inline-block p-4 bg-primary/10 rounded-lg">
                  <TrendingUp className="w-12 h-12 text-primary" />
                </div>
                <p className="text-foreground/60 font-medium">광고 성과 대시보드</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">완벽한 학습 도구</h2>
            <p className="text-foreground/70 mt-4 max-w-2xl mx-auto text-pretty">
              초보자부터 전문가까지 모두를 위한 포괄적인 교육 자료
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition duration-300"
              >
                <div className="inline-block p-3 bg-primary/10 rounded-lg mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{feature.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">당신이 얻을 수 있는 것들</h2>

            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                    <span className="text-primary font-bold text-lg">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">{benefit.title}</h3>
                  <p className="text-foreground/70 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-primary/30 to-primary/5 rounded-2xl border border-primary/20 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block p-4 bg-primary/10 rounded-lg">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <p className="text-foreground/60 font-medium mt-4">실전 교육 사례</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">투명한 가격 책정</h2>
            <p className="text-foreground/70 mt-4 text-pretty">당신의 필요에 맞는 플랜을 선택하세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className={`rounded-lg border p-8 transition ${
                  plan.popular ? "border-primary bg-primary/5 md:scale-105" : "border-border bg-card"
                }`}
              >
                {plan.popular && (
                  <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4">
                    인기
                  </div>
                )}
                <h3 className="font-bold text-foreground text-xl mb-2">{plan.name}</h3>
                <p className="text-foreground/70 text-sm mb-6">{plan.subtitle}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-foreground/70 ml-2">/월</span>
                </div>
                <Link
                  href="/get-started"
                  onClick={() => handleCTAClick(`가격 섹션 - ${plan.name} 플랜`)}
                >
                  <Button className="w-full mb-6" variant={plan.popular ? "default" : "outline"}>
                    시작하기
                  </Button>
                </Link>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-foreground/80 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/90 to-primary rounded-2xl p-12 text-center space-y-6 relative overflow-hidden">
          {/* 배경 장식 */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-balance">
              지금 시작해보세요
            </h2>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto text-pretty mt-4">
              1,000명 이상의 마케터가 이미 Meta Master와 함께 성공하고 있습니다. 당신도 지금 바로 시작하세요!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Link href="/get-started" onClick={() => handleCTAClick("CTA 섹션 - 무료 시작하기")}>
                <Button className="bg-white hover:bg-white/90 text-primary h-12 text-base font-semibold px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  무료로 시작하기 <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 h-12 text-base font-semibold px-8"
                onClick={() => {
                  console.log("[CTA 클릭] 데모 요청하기 버튼 클릭됨", {
                    timestamp: new Date().toISOString(),
                    source: "CTA 섹션 - 데모 요청",
                  })
                }}
              >
                데모 요청하기
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 플로팅 CTA 버튼 */}
      {showFloatingCTA && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
          <Link href="/get-started" onClick={() => handleCTAClick("플로팅 CTA")}>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-6 text-base font-semibold shadow-2xl rounded-full hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span>지금 시작하기</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">상품</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    기능
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    가격
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">회사</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    소개
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    블로그
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">법적</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    개인정보
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    약관
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">연락</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    지원
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground">
                    문의
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-foreground/60 text-sm">© 2025 Meta Master. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-foreground/60 hover:text-foreground text-sm">
                Twitter
              </a>
              <a href="#" className="text-foreground/60 hover:text-foreground text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-foreground/60 hover:text-foreground text-sm">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Feature data
const features = [
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "빠른 시작",
    description: "단계별 가이드로 5분 안에 첫 광고 캠프인을 만들어보세요.",
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "정교한 타게팅",
    description: "AI 기반 타게팅으로 가장 적합한 고객층을 찾아보세요.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
    title: "실시간 분석",
    description: "대시보드에서 캠프인 성과를 실시간으로 모니터링하세요.",
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: "커뮤니티 지원",
    description: "전문가와 학습자들이 모여있는 활발한 커뮤니티에서 배워보세요.",
  },
]

const benefits = [
  {
    title: "광고 ROI 40% 이상 증가",
    description: "효과적인 타게팅과 최적화 전략으로 광고 수익률을 극대화합니다.",
  },
  {
    title: "전문가 수준의 기법 습득",
    description: "현업 마케팅 전문가들로부터 직접 배우는 실무 중심 교육을 받습니다.",
  },
  {
    title: "전 플랫폼 통합 관리",
    description: "Facebook, Instagram, Threads를 한 대시보드에서 효율적으로 관리합니다.",
  },
  {
    title: "지속적인 업데이트와 지원",
    description: "플랫폼 변화에 따른 최신 정보와 24/7 고객 지원을 제공합니다.",
  },
]

const pricing = [
  {
    name: "스타터",
    subtitle: "개인 마케터용",
    price: "₩29,900",
    popular: false,
    features: ["기본 광고 생성 도구", "단일 광고 계정 관리", "월 1회 전략 상담", "기본 분석 리포트"],
  },
  {
    name: "프로",
    subtitle: "마케팅팀용",
    price: "₩79,900",
    popular: true,
    features: ["무제한 광고 생성", "5개 광고 계정 관리", "주간 전략 상담", "고급 분석 및 AI 최적화", "팀 협업 기능"],
  },
  {
    name: "엔터프라이즈",
    subtitle: "대규모팀용",
    price: "맞춤",
    popular: false,
    features: ["무제한 모든 기능", "무제한 광고 계정", "전담 계정 매니저", "API 접근", "커스텀 통합"],
  },
]
