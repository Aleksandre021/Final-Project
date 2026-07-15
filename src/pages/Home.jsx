import Section from '../components/Section.jsx'
import ProductList from '../components/ProductList.jsx'

function Home() {
  return (
    <div className="fade-in">
      <Section title="ჩვენი პროდუქტები">
        <ProductList />
      </Section>
    </div>
  )
}

export default Home
