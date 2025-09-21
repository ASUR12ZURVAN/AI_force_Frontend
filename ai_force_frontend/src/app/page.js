import Image from "next/image";
import Header from "./Header/header";
import Top_bar from "./Top_Bar/top_bar";
import Feature_card from "./Card/Card_features";
import AuthDrawer from "./Auth_Drawer/AuthDrawer";
import Features from "./more_content/more_content";

export default function Home() {
  return (
    <div>
      <Header />

      <Top_bar />
      <AuthDrawer />
      <Feature_card />
      <div>
        <title className="title">
          Your One stop solution for all documents
        </title>
      </div>
      <Features/>
    </div>
    
  );
}
