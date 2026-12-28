"use client"

import { useEffect } from "react"
import { evenementLien, trackEvent } from "@/lib/mesure"

/**
 * Clics sur un numéro de téléphone ou une adresse e-mail, partout sur le site, en un seul écouteur : pas de doublon
 * au changement de page, rien à ajouter sur chaque lien. Aucun envoi sans accord du visiteur (voir lib/mesure).
 */
export function MesureClics() {
  useEffect(() => {
    const surClic = (e: MouseEvent) => {
      const lien = e.target instanceof Element ? e.target.closest("a[href]") : null
      const nom = evenementLien(lien?.getAttribute("href"))
      if (nom) trackEvent(nom, { page: window.location.pathname })
    }
    document.addEventListener("click", surClic)
    return () => document.removeEventListener("click", surClic)
  }, [])
  return null
}
