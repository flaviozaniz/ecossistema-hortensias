import { AudienceTracks } from '@/components/home/audience-tracks'
import { EcosystemProofs } from '@/components/home/ecosystem-proofs'
import { Hero } from '@/components/home/hero'
import { LayerArchitecture } from '@/components/home/layer-architecture'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceTracks />
      <LayerArchitecture />
      <EcosystemProofs />
    </>
  )
}
