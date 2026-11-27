"use client"

import * as React from "react"
import Link from "next/link"
import { Globe } from "lucide-react"
import { GB, FR, ES, CN, IN, SA, BD, BR, RU, JP, DE, KR, PK, IR, IT, TR, ID, VN, PL, NL } from "country-flag-icons/react/3x2"
import { useIsMobile } from "@/hooks/use-mobile"
import { useLocale, useTranslations } from "next-intl"
import { useRouter, usePathname } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuContent,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

// [locale, native name, flag]: flag picks the country most associated with that translation
const LANGUAGES = [
  ["en", "English", GB],
  ["fr", "Français", FR],
  ["es", "Español", ES],
  ["zh", "中文", CN],
  ["hi", "हिन्दी", IN],
  ["ar", "العربية", SA],
  ["bn", "বাংলা", BD],
  ["pt", "Português", BR],
  ["ru", "Русский", RU],
  ["ja", "日本語", JP],
  ["de", "Deutsch", DE],
  ["ko", "한국어", KR],
  ["ur", "اردو", PK],
  ["fa", "فارسی", IR],
  ["it", "Italiano", IT],
  ["tr", "Türkçe", TR],
  ["id", "Bahasa Indonesia", ID],
  ["vi", "Tiếng Việt", VN],
  ["pl", "Polski", PL],
  ["nl", "Nederlands", NL],
] as const

export function Navbar() {
  const isMobile = useIsMobile()
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale();

  const switchLocale = (newLocale: string) => {
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPathname)
  }

  const t = useTranslations('Navbar');
  const current = LANGUAGES.find(([code]) => code === locale)
  const CurrentFlag = current?.[2]

  return (
    <NavigationMenu viewport={isMobile} className="w-100-vw bg-white border-b dark:bg-black dark:border-b-slate-700 m-auto gap-3 flex justify-center h-content-center items-center h-20 font-mono lg:text-2xl md:text-lg sm:text-md text-md">
      <NavigationMenuList className="flex-wrap">
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/">{t('home')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/about">{t('about')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/education">{t('education')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/experience">{t('experience')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/projects">{t('projects')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/blog">{t('blog')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
            {CurrentFlag ? <CurrentFlag aria-hidden className="w-5 h-auto rounded-[2px]" /> : <Globe className="w-5 h-5" />}
              <span className="ms-2" lang={locale}>{current?.[1] ?? locale.toUpperCase()}</span>
            </NavigationMenuTrigger>
              {/* <NavigationMenuItem onClick={() => switchLocale("en")}>
                English
              </NavigationMenuItem>
              <NavigationMenuItem onClick={() => switchLocale("fr")}>
                Français
              </NavigationMenuItem> */}
              <NavigationMenuContent>
                <ul className="grid grid-cols-2 w-[300px] gap-2">
                  {LANGUAGES.map(([code, name, Flag]) => (
                    <li key={code}>
                      <NavigationMenuLink asChild>
                        <button lang={code} onClick={() => switchLocale(code)} className="flex flex-row items-center gap-2">
                          <Flag aria-hidden className="w-5 h-auto shrink-0 rounded-[2px]" />
                          {name}
                        </button>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
