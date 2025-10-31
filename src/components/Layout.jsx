import Header from "./Header";
import Footer from "./Footer";

export default function Layout({children}){
    return (
        <div>
            <Header/>
            <div className="font-sans">
                      {children}
            </div>
            <Footer></Footer>
        </div>

    )
}