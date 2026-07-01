import "./Item.css";

function Item(){
    return(
        <>
     <div className="main">
        <div className="info-i">
            <h1 id="head">What's waiting for<br/> you <br/>on the app?</h1>
            <br/>
            <p id="paira">Our app is packed with features that<br/>
             enable you to experience food<br/>
              delivery like never before</p>
        </div>
        <div className="phone-center">
            <img src="/public/Phone.webp" id="phone"/>
            <img src="/public/Calender.avif" id="cal" />
        </div>

        <div className="phone-left">
            <div className="left-i">
                <img src="/public/Logo/Fruit.webp" className="left-img"/>
                <p>Fruits</p>
            </div>
            <div className="left-i">
                <img src="/public/Logo/Gift.webp" className="left-img"/>
                <p>Gifts</p>
            </div>
            <br/>
            <div className="left-i">
                <img src="/public/Logo/Plan.webp" className="left-img"/>
                <p>Plans</p>
            </div>
            <div className="left-i">
                <img src="/public/Logo/WegMod.webp" className="left-img"/>
                <p>Vege mode</p>
            </div>
        </div>

        <div className="phone-right">
            <div className="right-i">
                <img src="/public/Logo/Plan.webp" className="right-img"/>
                <p>Gourmet</p>
            </div>
            <div className="right-i">
                <img src="/public/Logo/Offers.webp" className="right-img"/>
                <p>Offers</p>
            </div>
            <div className="right-i">
                <img src="/public/Logo/Food on train.webp" className="right-img"/>
                <p>Food on train</p>
            </div>
            <div className="right-i">
                <img src="/public/Logo/Collections.webp" className="right-img"/>
                <p>Collections</p>
            </div>
        </div>
     </div>
        </>
    );
}
export default Item;