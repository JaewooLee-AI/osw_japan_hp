import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { SuginoiPage } from "./pages/SuginoiPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { NoticesPage } from "./pages/NoticesPage";
import { FaqPage } from "./pages/FaqPage";
import { InquiryPage } from "./pages/InquiryPage";
import { WeatherPage } from "./pages/WeatherPage";
import { AboutPage } from "./pages/AboutPage";
import { LegalPage } from "./pages/LegalPage";
import { SearchPage } from "./pages/SearchPage";

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/packages" element={<CatalogPage category="package" />} />
          <Route path="/packages/:region" element={<CatalogPage category="package" />} />
          <Route path="/theme" element={<CatalogPage category="theme" />} />
          <Route path="/golf" element={<CatalogPage category="golf" />} />
          <Route path="/golf/:region" element={<CatalogPage category="golf" />} />
          <Route path="/day-tours" element={<CatalogPage category="day_tour" />} />
          <Route path="/day-tours/:region" element={<CatalogPage category="day_tour" />} />
          <Route path="/suginoi" element={<SuginoiPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/community/notices" element={<NoticesPage />} />
          <Route path="/community/faq" element={<FaqPage />} />
          <Route path="/inquiry" element={<InquiryPage />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/legal/:type" element={<LegalPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
