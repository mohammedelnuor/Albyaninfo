"use client";

import Image from "next/image";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SetshLangwtch from "./setshLangwtch";
import { useTranslations } from "next-intl";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/abuot" },
  { name: "Projects", href: "/products" },
  { name: "Contact", href: "/contact" },
];

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();

  const normalizedPath =
    pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";

  return (
    <Disclosure
      as="nav"
      className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-md"
    >
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex min-h-16 items-center justify-between gap-3">
              <div className="flex shrink-0 items-center">
                <Link href="/" className="flex items-center gap-2">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full">
                    <Image
                      src="/images/logo.png"
                      alt="logo"
                      fill
                      sizes="36px"
                      priority
                      className="object-contain"
                    />
                  </div>

                  <span className="text-lg sm:text-xl font-bold text-[#174C4F]">
                    {t("title")}
                  </span>
                </Link>
              </div>

              <div className="hidden md:flex flex-1 justify-center">
                <div className="flex items-center gap-2 lg:gap-4">
                  {navigation.map((item) => {
                    const isActive = normalizedPath === item.href;

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={classNames(
                          "rounded-lg px-3 lg:px-4 py-2 text-sm font-semibold",
                          isActive
                            ? "bg-[#E58B72] text-white"
                            : "text-gray-600"
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <div className="flex items-center justify-center">
                  <SetshLangwtch />
                </div>

                <div className="md:hidden">
                  <DisclosureButton
                    className="inline-flex items-center justify-center rounded-lg p-2 text-[#174C4F] border border-gray-200"
                    aria-label={open ? "Close menu" : "Open menu"}
                  >
                    {open ? (
                      <XMarkIcon className="h-6 w-6" />
                    ) : (
                      <Bars3Icon className="h-6 w-6" />
                    )}
                  </DisclosureButton>
                </div>
              </div>
            </div>
          </div>

          <DisclosurePanel className="md:hidden border-t border-gray-100 bg-white">
            <div className="flex flex-col gap-1 px-4 py-3">
              {navigation.map((item) => {
                const isActive = normalizedPath === item.href;

                return (
                  <DisclosureButton
                    key={item.name}
                    as={Link}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={classNames(
                      "w-full rounded-lg px-4 py-3 text-sm font-semibold",
                      isActive
                        ? "bg-[#E58B72] text-white"
                        : "text-gray-600"
                    )}
                  >
                    {item.name}
                  </DisclosureButton>
                );
              })}
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}