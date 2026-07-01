import "./Center.css";

function Center(){
    return(
        <>
        <div className="Center-up">
            <div className="box-info">
                <h1>Better food for<br/>more people</h1>
                <br/>
                <p>For over a decade, we’ve enabled our <br/>
                customers to discover new tastes,<br/>
                 delivered right to their doorstep</p>
            </div>
            <img src="/public/Burger.avif" className="slid-img" id="slid1"/>
               <img src="/public/Momos.avif"  className="slid-img" id="slid2"/>
                  <img src="/public/Pizza.avif" className="slid-img" id="slid3"/>
                  <div className="main-logo">
                    <div className="main1">
                        <img src="/public/HutLogo.webp"/>
                        <br/>
                        <b>3,00,000+</b>
                        <br/>
                        <p>restaurants</p>
                    </div>
                       <div className="main1">
                        <img src="/public/MapLogo.webp"/>
                        <br/>
                        <b>800+</b>
                        <br/>
                        <p>cities</p>
                    </div>
                     <div className="main1">
                        <img src="/public/ListLogo.webp"/>
                        <br/>
                        <b>3 billion+</b>
                        <br/>
                        <p>orders delivered</p>
                    </div>
                  </div>
        </div>
        </>
    );
}
export  default Center;