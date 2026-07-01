import "./Down.css";

function Down(){
    return(
        <>
<div className="Down-box">
    <div className="scan-phon">
        <b  id="scan-info">Scan the QR code and Download the App</b>
        <img src="/public/Logo/Scanner.avif"/>
    </div>
    <div className="D-info">
        <h1 id="now">Download the app now!</h1>
        <br/>
        <p id="d-paira">Experience seamless online ordering<br/>
only on the Zomato ap</p>
    </div>
<div className="Applink2">
<button onClick={()=>window.open("https://play.google.com/store/apps/details?id=com.application.zomato&pcampaignid=web_share")} id="playstor"></button>
<button onClick={()=>window.open("https://apps.apple.com/in/app/zomato-food-delivery-dining/id434613896")} id="Appstor"/>
</div>
</div>
        </>
    );
}
export default Down;