"use client"

import Image from "next/image"
import { ExternalLink, MapPin } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface Country {
  name: {
    common: string
    official: string
  }
  flags: {
    png: string
    svg: string
    alt?: string
  }
  population: number
  region: string
  capital?: string[]
  languages?: { [key: string]: string }
  currencies?: {
    [key: string]: {
      name: string
      symbol: string
    }
  }
  maps?: {
    googleMaps: string
    openStreetMaps: string
  }
  coatOfArms?: {
    png?: string
    svg?: string
  }
}

interface CountryDetailsModalProps {
  country: Country
  open: boolean
  onClose: () => void
  formatLanguages: (languages?: { [key: string]: string }) => string
  formatCurrencies: (currencies?: {
    [key: string]: { name: string; symbol: string }
  }) => string
}

export function CountryDetailsModal({
  country,
  open,
  onClose,
  formatLanguages,
  formatCurrencies,
}: CountryDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{country.name.common}</DialogTitle>
          <DialogDescription>{country.name.official}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Flag and Coat of Arms */}
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-sm font-medium mb-2">National Flag</p>
              <Image
                src={country.flags.svg || country.flags.png}
                alt={country.flags.alt || `${country.name.common} flag`}
                width={200}
                height={133}
                className="rounded-lg border w-full h-auto"
              />
            </div>
            {country.coatOfArms?.png && (
              <div className="flex-1">
                <p className="text-sm font-medium mb-2">Coat of Arms</p>
                <Image
                  src={country.coatOfArms.svg || country.coatOfArms.png}
                  alt={`${country.name.common} coat of arms`}
                  width={200}
                  height={200}
                  className="rounded-lg border w-full h-auto"
                />
              </div>
            )}
          </div>

          <Separator />

          {/* Basic Information */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Region</p>
              <p className="text-base mt-1">{country.region}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Population</p>
              <p className="text-base mt-1">{country.population.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Capital</p>
              <p className="text-base mt-1">{country.capital?.join(", ") || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Languages</p>
              <p className="text-base mt-1">{formatLanguages(country.languages)}</p>
            </div>
          </div>

          <Separator />

          {/* Currencies */}
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Currencies</p>
            <p className="text-base">{formatCurrencies(country.currencies)}</p>
          </div>

          <Separator />

          {/* Maps */}
          {country.maps && (
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-3">View on Maps</p>
              <div className="flex gap-2">
                {country.maps.googleMaps && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={country.maps.googleMaps} target="_blank" rel="noopener noreferrer">
                      <MapPin className="mr-2 h-4 w-4" />
                      Google Maps
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                )}
                {country.maps.openStreetMaps && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={country.maps.openStreetMaps} target="_blank" rel="noopener noreferrer">
                      <MapPin className="mr-2 h-4 w-4" />
                      OpenStreetMap
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
