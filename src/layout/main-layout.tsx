import { Outlet } from "react-router";
import { Header } from "../components/header";
import { SamplePage } from "../pages/sample-page";
import { Footer } from "../components/footer";
import { useOutletContext } from "react-router";


function MainOutlet () {
    return (
        <SamplePage>
            <Header/>
            <Outlet context={useOutletContext()}/>
            <Footer />
        </SamplePage>
    );
}

export { MainOutlet }