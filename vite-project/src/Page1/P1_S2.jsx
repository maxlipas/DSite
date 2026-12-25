import classes from '../Page1/P1_S2.module.scss'
import { Photo } from "../Photo"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
export default function App(){
    return(
        <>
            <section className={classes.sect4}>
                <div className={classes.centrov}>
                    <div className={classes.verh}>
                        <p>-------------------------------------------------------</p>
                        <h1>OUR NEW ARTICLES</h1>
                        <p>------------------------------------------------------</p>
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
                        <div className={classes.kartinka1}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka2}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka3}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka1}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka2}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka3}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka1}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka2}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.kartinka3}>
                            <div className={classes.tekst}>
                                <div className={classes.data}>
                                    <p>23 MAR</p>
                                </div>
                                <h1>How to make perfect cakes at home</h1>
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