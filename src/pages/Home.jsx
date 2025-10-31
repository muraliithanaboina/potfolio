import Layout from "../components/Layout";
import Lottie from "lottie-react";
import anim from "../../public/animations/anim.json";

//intro section
export default function Home() {
  return (
    <Layout>
      <div className="h-screen bg-theme-color">
        <div className="grid   grid-cols-1 md:grid-cols-2 h-screen items-center border-0 md:border-4 border-white transform rotate-0 md:rotate-12
        mx-12 bg-theme-color">
          <div className="h-1/2 ml-28">
            <Lottie 
              animationData={anim} 
              loop={true} 
              autoplay={true} 
               className="w-72 max-w-md" 
            />
          </div>
          <div className="text-white font-sans font-bold md:px-5">
            <h1 className="font-sans text-4xl md:text-7xl">Hi,I am <b className="text-yellow-500">Murali </b></h1>
            <h1 className="font-sans text-4xl">FullStack <b className="text-red-500">Developer </b></h1>

         
          </div>
        </div>
        
      </div>
    </Layout>
  );
}
