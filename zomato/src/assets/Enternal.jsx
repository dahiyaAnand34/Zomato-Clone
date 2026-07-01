import "./Enternal.css";

function Enternal(){
    return(
        <>
        <div className="main-e">
            <div className="app-box">
                <div className="app-link" onClick={()=> window.open('https://www.zomato.com/chhindwara/restaurants')}>
                    <img src="/public/Logo/ZomatoLogo.webp" className="app-logo"/>
                    <b className="app-name">ZOMATO</b>
                    <p className="class-detail">Check it out</p>
                </div>
                <div className="app-link" onClick={()=> window.open('https://blinkit.com/')}>
                    <img src="/public/Logo/BlinkKitLogo.webp" className="app-logo"/>
                    <b className="app-name">BLINKIT</b>
                    <p className="class-detail">Check it out</p>
                </div>
                <div className="app-link" onClick={()=> window.open('https://www.district.in/')}>
                    <img src="/public/Logo/DistrictLogo.webp" className="app-logo"/>
                    <b className="app-name">DISTRICT</b>
                    <p className="class-detail">Check it out</p>
                </div>
                <div className="app-link" onClick={()=> window.open('https://www.hyperpure.com/')}>
                    <img src="/public/Logo/HyperPure.webp" className="app-logo"/>
                    <b className="app-name">HYPERPURE</b>
                    <p className="class-detail">Check it out</p>
                </div>
            </div>
        </div>
        </>
    );
}
export default Enternal;