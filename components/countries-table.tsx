"use client"

import { useEffect, useState } from "react"
import { ChevronDown, ChevronUp, ChevronsUpDown, Info, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CountryDetailsModal } from "@/components/country-details-modal"
import Image from "next/image"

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

type SortField = "name" | "population" | "region" | "capital"
type SortDirection = "asc" | "desc"

export function CountriesTable() {
  const [countries, setCountries] = useState<Country[]>([])
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const itemsPerPage = 10

  useEffect(() => {
    fetchCountries()
  }, [])

  useEffect(() => {
    filterAndSortCountries()
  }, [countries, searchQuery, sortField, sortDirection])

  const fetchCountries = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,languages,currencies,maps,coatOfArms",
      )
      if (!response.ok) throw new Error("Failed to fetch countries")
      const data = await response.json()
      setCountries(data)
      setIsLoading(false)
    } catch (err) {
      setError("Failed to load countries data. Please try again.")
      setIsLoading(false)
    }
  }

  const filterAndSortCountries = () => {
    let filtered = [...countries]

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((country) => country.name.common.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortField) {
        case "name":
          aValue = a.name.common
          bValue = b.name.common
          break
        case "population":
          aValue = a.population
          bValue = b.population
          break
        case "region":
          aValue = a.region
          bValue = b.region
          break
        case "capital":
          aValue = a.capital?.[0] || ""
          bValue = b.capital?.[0] || ""
          break
        default:
          return 0
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      return sortDirection === "asc" ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number)
    })

    setFilteredCountries(filtered)
    setCurrentPage(1)
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ChevronsUpDown className="ml-2 h-4 w-4" />
    }
    return sortDirection === "asc" ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />
  }

  const formatLanguages = (languages?: { [key: string]: string }) => {
    if (!languages) return "N/A"
    return Object.values(languages).join(", ")
  }

  const formatCurrencies = (currencies?: {
    [key: string]: { name: string; symbol: string }
  }) => {
    if (!currencies) return "N/A"
    return Object.values(currencies)
      .map((currency) => `${currency.name} (${currency.symbol})`)
      .join(", ")
  }

  // Pagination
  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentCountries = filteredCountries.slice(startIndex, endIndex)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="mt-4 text-muted-foreground">Loading countries data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <p className="text-destructive">{error}</p>
          <Button onClick={fetchCountries} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search countries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          {filteredCountries.length} {filteredCountries.length === 1 ? "country" : "countries"}
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Flag</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("name")}
                  className="flex items-center p-0 hover:bg-transparent"
                >
                  Country Name
                  {getSortIcon("name")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("population")}
                  className="flex items-center p-0 hover:bg-transparent"
                >
                  Population
                  {getSortIcon("population")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("region")}
                  className="flex items-center p-0 hover:bg-transparent"
                >
                  Region
                  {getSortIcon("region")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("capital")}
                  className="flex items-center p-0 hover:bg-transparent"
                >
                  Capital
                  {getSortIcon("capital")}
                </Button>
              </TableHead>
              <TableHead>Languages</TableHead>
              <TableHead className="w-24">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentCountries.map((country) => (
              <TableRow key={country.name.common}>
                <TableCell>
                  <Image
                    src={country.flags.png || "/placeholder.svg"}
                    alt={country.flags.alt || `${country.name.common} flag`}
                    width={40}
                    height={30}
                    className="rounded border object-cover"
                  />
                </TableCell>
                <TableCell className="font-medium">{country.name.common}</TableCell>
                <TableCell>{country.population.toLocaleString()}</TableCell>
                <TableCell>{country.region}</TableCell>
                <TableCell>{country.capital?.[0] || "N/A"}</TableCell>
                <TableCell className="max-w-xs truncate">{formatLanguages(country.languages)}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedCountry(country)}>
                    <Info className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to {Math.min(endIndex, filteredCountries.length)} of {filteredCountries.length}{" "}
          results
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                  className="w-10"
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>

      {selectedCountry && (
        <CountryDetailsModal
          country={selectedCountry}
          open={!!selectedCountry}
          onClose={() => setSelectedCountry(null)}
          formatLanguages={formatLanguages}
          formatCurrencies={formatCurrencies}
        />
      )}
    </div>
  )
}
