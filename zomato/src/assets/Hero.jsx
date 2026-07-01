import "./Hero.css";

function Hero(){
    return(
        <>
        <div className="main-hero">
            <video src="/public/Zomato2.0.mp4" id="video" autoPlay muted loop/>
<div className="info">
    <h1 id="zom">ZOMATO</h1>
    <br/>
    <h1 id="zom-info">India's #1 <br/>food delivery app</h1>
</div>
<div className="Applink">
<button onClick={()=>window.open("https://play.google.com/store/apps/details?id=com.application.zomato&pcampaignid=web_share")} id="playstor"></button>
<button onClick={()=>window.open("https://apps.apple.com/in/app/zomato-food-delivery-dining/id434613896")} id="Appstor"/>
    <p id="p-info">Experience fast & easy online ordering<br/>
on the Zomato app</p>
</div>

        </div>
        </>
    );
}
export default Hero;