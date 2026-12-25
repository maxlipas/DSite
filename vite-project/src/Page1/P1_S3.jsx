import classes from '../Page1/P1_S3.module.scss'
import { Photo } from "../Photo"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
export default function App(){
    return(
        <>
            <section className={classes.sect6}>
                <div className={classes.centrov}>
                    <div className={classes.verh}>
                        <p>-------------------------------------------------------</p>
                        <h1>OUR CUSTOMERS</h1>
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
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.bad}></img>
                                <div className={classes.imya}>
                                    <h1>Bianka P.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.boys}></img>
                                <div className={classes.imya}>
                                    <h1>Jakub S.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.bad}></img>
                                <div className={classes.imya}>
                                    <h1>Bianka P.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.boys}></img>
                                <div className={classes.imya}>
                                    <h1>Jakub S.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                        </div>
                    </div>
                    </SwiperSlide>
                    <SwiperSlide className={classes.slayd}>
                    <div className={classes.kartochka}>
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.bad}></img>
                                <div className={classes.imya}>
                                    <h1>Bianka P.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                        </div>
                    </div>
                    <div className={classes.kartochka}>
                        <div className={classes.otzyv}>
                            <div className={classes.chel}>
                                <img src={Photo.boys}></img>
                                <div className={classes.imya}>
                                    <h1>Jakub S.</h1>
                                    <p>Bratislava, Slovakia</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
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