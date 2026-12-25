import classes from '../Page1/P1_S1.module.scss'
import { Photo } from "../Photo"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
export default function App(){
    return(
        <>
            <section className={classes.sect3}>
                <div className={classes.centrov}>
                    <div className={classes.verh}>
                        <p>-------------------------------------------------------</p>
                        <h1>OUR BEST SELLERS</h1>
                        <p>------------------------------------------------------</p>
                    </div>
                    <div className={classes.vse}>
                        <p>See All</p>
                    </div>
                    <div className={classes.slayder}>
                    <Swiper
                    nested={true}
                    slidesPerView={1}
                    spaceBetween={30}
                    loop={true}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={false}
                    modules={[Pagination, Navigation]}
                    className={classes.krutilka}
                    >
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake1}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake2}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake3}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake1}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake2}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake3}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake1}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake2}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.vnutri}>
                            <img src={Photo.cake3}></img>
                            <h1>3-tier red velvet cake</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                            <div className={classes.cena}>
                                <p>45.90 €</p>
                                <button className={classes.vkorzinu}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                    </Swiper>
                    </div>
                </div>
            </section>
        </>
    )
}