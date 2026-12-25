import { useState } from 'react'
import { Photo } from "../src/Photo"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import classes from "./App.module.scss"
import { EffectCube} from 'swiper/modules';
import P1_S1 from './Page1/P1_S1'
import P1_S2 from './Page1/P1_S2'
import P1_S3 from './Page1/P1_S3'
function App() {
  const [cubeTransitioning, setCubeTransitioning] = useState(false)
  return (
    <>
    <Swiper 
        effect={'cube'}
        direction='vertical'
        grabCursor={true}
        cubeEffect={{
          shadow: false,
          slideShadows: false,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
        pagination={true}
        modules={[EffectCube]}
        onSlideChangeTransitionStart={() => setCubeTransitioning(true)}
        onSlideChangeTransitionEnd={() => setCubeTransitioning(false)}
        className={`${classes.slayder} ${cubeTransitioning ? classes.perekrut : ''}`}
      >
        <SwiperSlide>
          <section className={classes.sect1}>
            <header>
              <nav>
                <div className={classes.shapka}>
                  <h1>Bakery</h1>
                  <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">Shop</a></li>
                    <li><a href="">Services</a></li>
                    <li><a href="">Blog</a></li>
                  </ul>
                  <div className={classes.akkaunt}>
                    <p>Login/Register</p>
                    <img src={Photo.MAN}></img>
                  </div>
                </div>
              </nav>
            </header>
            <div className={classes.geroy}>
              <div className={classes.ryad}>
                <div className={classes.levo}>
                  <h1>Sweet moments, freshly baked with love</h1>
                  <p>Customized cakes, treats and every thing sweet for all your special moments.</p>
                  <button className={classes.knopka}>Shop Now</button>
                  <div className={classes.socseti}>
                    <img src={Photo.socialmedia}></img>
                  </div>
                </div>
                <img className={classes.ponchik} src={Photo.donut}></img>
              </div>
              <img className={classes.strelka} src={Photo.strelka}></img>
            </div>
          </section>
        </SwiperSlide>
        <SwiperSlide>
          <section className={classes.sect2}>
            <div className={classes.centrov}>
              <div className={classes.zagolovok}>
                <p>See Collection</p>
                <h1>OUR FINE HOME MADE CHOCOLATES</h1>
              </div>
              <div className={classes.kartochka}>
                <img src={Photo.Pzeki}></img>
                <div className={classes.spisok}>
                  <p>There are some redeming factors in greeking text</p>
                  <p>There are some redeming factors in greeking text</p>
                  <p>There are some redeming factors in greeking text</p>
                </div>
              </div>
            </div>
          </section>
        </SwiperSlide>
        <SwiperSlide>
          <P1_S1/>
        </SwiperSlide>
        <SwiperSlide>
          <P1_S2/>
        </SwiperSlide>
        <SwiperSlide>
          <P1_S3/>
        </SwiperSlide>
        <SwiperSlide>
          <footer>
            <div className={classes.glavniy}>
              <div className={classes.leviy}>
                <h1>Bakery</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <img src={Photo.normal}></img>
              </div>
              <div className={classes.praviy}>
                <div className={classes.spisok}>
                  <h1>OUR STORES</h1>
                  <p>SLOVAKIA</p>
                  <p>CZECH REPUBLIC</p>
                  <p>FINLAND</p>
                  <p>POLAND</p>
                </div>
                <div className={classes.spisok}>
                  <h1>USEFUL LINKS</h1>
                  <p>HOME</p>
                  <p>PRIVACY POLICY</p>
                  <p>TERMS CONDITIONS</p>
                  <p>CONTACT US</p>
                </div>
              </div>
            </div>
          </footer>
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default App
