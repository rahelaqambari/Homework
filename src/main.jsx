import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Slider from "./Slider.jsx";
import Swiper from './swiper.jsx';
import Carts from './Carts.jsx';
import Banner from './banner.jsx';
import Firstpart from './Firstpart.jsx';
import Secondpart from './Secondpart.jsx';
import Sebanner from './Sebanner.jsx';
import Secondslid from './Secondslid.jsx'
import Thbanner from './Thbanner.jsx';
import Thpart from './Thpart.jsx';
import Fifthpart from './Fifthpart.jsx';
import Sixthpart from './Sixthpart.jsx';
import Forthpart from './Forthpart.jsx';
import Footer from './footer.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Slider/>
   <Swiper/>
   <Carts />
   <Banner />
   <Firstpart />
   <Secondpart />
   <Sebanner />
   <Secondslid />
   <Thbanner />
   <Thpart />
   <Fifthpart />
   <Sixthpart />
   <Forthpart />
   <Footer />
  </StrictMode>,
)
