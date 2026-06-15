import HeroCarousel from "@/components/HeroCarousel";
import ProductCategorySlider from "@/components/ProductCategorySlider";
import ScenarioShowcase from "@/components/ScenarioShowcase";
import PremiumTrendingCTA from "@/components/PremiumTrendingCTA";
import ImouProtectCTA from "@/components/ImouProtectCTA";
import ImouBrandGrid from "@/components/ImouBrandGrid";

export default function HomePage() {
    return (
        <>
            {/* Hero Carousel */}
            <HeroCarousel />

            {/* Product Category Slider */}
            <ProductCategorySlider />

            {/* Interactive Scenario Showcase */}
            <ScenarioShowcase />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <hr className="border-border" />
            </div>

            {/* Premium Ecosystem Showcase CTA */}
            <PremiumTrendingCTA />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <hr className="border-border" />
            </div>

            <ImouBrandGrid />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <hr className="border-border" />
            </div>

            <ImouProtectCTA />
        </>
    );
}
