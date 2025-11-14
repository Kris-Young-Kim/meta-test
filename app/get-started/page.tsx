"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function GetStartedPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-foreground text-lg hidden sm:inline">Meta Master</span>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                돌아가기
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              시작하기
            </h1>
            <p className="text-lg text-foreground/70">
              Meta Master와 함께 디지털 마케팅 여정을 시작하세요
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">계정 만들기</h2>
              <p className="text-foreground/70 mb-6">
                무료로 시작하고 Meta 광고 마스터가 되어보세요. 신용카드 정보는 필요하지 않습니다.
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  이메일 주소
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                  비밀번호
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="홍길동"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  name="terms"
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />
                <label htmlFor="terms" className="text-sm text-foreground/70">
                  <a href="#" className="text-primary hover:underline">이용약관</a> 및{" "}
                  <a href="#" className="text-primary hover:underline">개인정보처리방침</a>에 동의합니다
                </label>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base">
                무료로 시작하기
              </Button>
            </form>

            <div className="pt-6 border-t border-border">
              <p className="text-center text-sm text-foreground/70">
                이미 계정이 있으신가요?{" "}
                <a href="#" className="text-primary hover:underline font-medium">
                  로그인
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

