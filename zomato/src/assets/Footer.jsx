import "./Footer.css";
function Footer(){
    return(
        <>
        <div className="Footer-main">
<div className="foot-list">
    <h2>Eternal</h2>
    <ul>
        <li onClick={()=>window.open('https://www.zomato.com/')}>Zomato</li>
         <li onClick={()=>window.open('https://blinkit.com/')}>Blinkit</li>
          <li onClick={()=>window.open('https://www.district.in/')}>District</li>
            <li onClick={()=>window.open('https://www.hyperpure.com/')}>Hyperpure</li>
              <li onClick={()=>window.open('https://www.feedingindia.org/')}>Feeding India</li>
                <li onClick={()=>window.open('https://www.eternal.com/investor-relations/')}>Invester Relation</li>
    </ul>
</div>
<div className="foot-list">
    <h2>For Restourent</h2>
    <ul>
        <li onClick={()=>window.open('https://www.zomato.com/partner-with-us/new/')}>Partner with us</li>
         <li onClick={()=>window.open('https://play.google.com/store/apps/details?id=com.application.services.partner&amp;hl=en_IN&amp;gl=US')}>Apps for you</li>
          <li onClick={()=>window.open('https://www.zomato.com/restaurant-expansion-consulting-services/')}>Restourent cunsulting</li>
    </ul>
</div>

<div className="foot-list">
    <h2>For Delivery Partners</h2>
    <ul>
        <li onClick={()=>window.open('https://www.zomato.com/deliver-food/')}>Partner with us</li>
        <li onClick={()=>window.open('https://play.google.com/store/apps/details?id=com.zomato.delivery&hl=en_IN&gl=US')}>Apps for you</li>
    </ul>
</div>

<div className="foot-list">
    <h2>Learn More</h2>
    <ul>
        <li onClick={()=>window.open('https://www.zomato.com/policies/privacy/')}>Privecy</li>
         <li onClick={()=>window.open('https://www.zomato.com/policies/security/')}>Security</li>
          <li onClick={()=>window.open('https://www.zomato.com/policies/terms-of-service/')}>Terms & Services</li>
           <li onClick={()=>window.open('https://www.zomato.com/contact')}>Help & Support</li>
            <li onClick={()=>window.open('https://www.zomato.com/report-fraud')}>Report and Froud</li>
             <li onClick={()=>window.open('https://www.zomato.com/blog/')}>Blog</li>
    </ul>
</div>
        </div>
        </>
    );
}
export default Footer;