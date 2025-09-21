import Card from "@/components/ui/Card";
import "@/app/Card/Feature_card.css";
 // optional SVG import as string

const bitcoinSVGContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.37 1277.39"><polygon fill="#343434" points="392.07,0 383.5,29.11 383.5,873.74 392.07,882.29 784.13,650.54"/></svg>`;


export default function Feature_card() {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", padding: "20px" }} className="Card_content">
      <Card
        svgContent={bitcoinSVGContent}
        title="Bitcoin"
        subtitle="BTC"
        price="29,000€"
      />
      <Card
        svgContent={bitcoinSVGContent}
        title="Ethereum"
        subtitle="ETH"
        price="1,800€"
      />
      <Card
        svgContent={bitcoinSVGContent}
        title="Cardano"
        subtitle="ADA"
        price="0.35€"
        />
          
    <Card
        svgContent={bitcoinSVGContent}
        title="Cardano"
        subtitle="ADA"
        price="0.35€"
      />
          
    </div>
  );
}
