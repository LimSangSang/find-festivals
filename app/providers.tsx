'use client'

import { useEffect, useState } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // 서버 사이드 렌더링 시에는 Provider 없이 렌더링
  if (!mounted) {
    return <>{children}</>
  }

  // Next.js 개발 환경에서는 TDSMobileAITProvider를 사용하지 않음
  // 프로덕션 빌드(Static Export)에서만 필요
  if (process.env.NODE_ENV === 'development') {
    return <>{children}</>
  }

  // 프로덕션 환경에서만 Provider 적용 (Static Export 시)
  // AppsInToss 환경에서는 정상 작동
  try {
    const { TDSMobileAITProvider } = require('@toss/tds-mobile-ait')
    return (
      <TDSMobileAITProvider>
        {children}
      </TDSMobileAITProvider>
    )
  } catch (error) {
    // Provider 로드 실패 시 children만 반환
    console.warn('TDSMobileAITProvider could not be loaded:', error)
    return <>{children}</>
  }
}
