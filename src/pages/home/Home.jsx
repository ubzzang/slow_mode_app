import { useEffect, useState } from 'react';
import useUserStore from '../../store/useUserStore';
import './Home.css';
import { getMonthlyAverage } from '../../service/month.service';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function Home() {
  gsap.registerPlugin(ScrollTrigger);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const currentUser = useUserStore((state) => state.user);

  const [monthlyAvg, setMonthlyAvg] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".sc01 .mainTxt", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    });

    gsap.from(".sc01 .info", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    });

    gsap.from(".sc01 .img", {
      opacity: 0,
      y: 60,
      duration: 1.2,
      delay: 0.2,
      ease: "power3.out",
    });

    gsap.from(".sc01 .txt", {
      opacity: 0,
      y: 40,
      duration: 1,
      delay: 0.4,
      ease: "power3.out",
    });

    gsap.from(".sc02 li", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".sc02",
        start: "top 80%",  // 화면 아래에서 올라올 때
      },
    });

    gsap.from(".sc03 h3", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".sc03",
        start: "top 85%",
      },
    });

    gsap.from(".sc03 a", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".sc03",
        start: "top 80%",
      },
    });

    gsap.from(".sc03 .img", {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".sc03 .img",
        start: "top 85%",
      },
    });

    gsap.from(".sc03 .slider-container", {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".sc03 .slider-container",
        start: "top 90%",
      },
    });

    gsap.from(".sc04 .txt", {
      opacity: 0,
      y: 100,
      duration: 1.5,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".sc02",
        start: "top 80%",  // 화면 아래에서 올라올 때
      },
    });

  }, []);


  useEffect(() => {
    if (currentUser) {
      getMonthlyAverage(year, month)
        .then(res => {
          setMonthlyAvg(res.data);
          console.log("📌 월 평균 데이터:", res.data);
        })
        .catch(err => console.error(err));
    }
  }, [year, month, currentUser]); // ⭐ currentUser 의존성 추가


  const getRoutineDays = (progress) => {
    if (!progress) return 0;
    return Object.keys(progress).length;
  };

  return (
    <main>
      <section className="sc01">
        <div className="inner">
          <div className="con">
            <div className='mainTxt'>
              <h1>느리게 사는 힘,<br />건강을 길게 채우는 방법</h1>
              <p>
                건강 루틴, 왜 매일 실패할까?<br />
                우리는 바쁘고, 지치고, 꾸준함이 어렵습니다. <br />
                슬로우모드는 작은 발걸음의 힘으로 변화를 시작하게 도와줍니다.
              </p>
            </div>
            <div>
              <div className="img">
                <img src="/img/main/default.svg" alt="Default Image" />
              </div>
              <div className="info">
                {currentUser ? (
                  <>
                    <div className="afterLogin">
                      {/* 로그인한 경우 */}
                      <p><span>{currentUser.username}님 </span>, 오늘도 반가워요!</p>
                      <div>
                        <div>
                          <h1>저속노화 레벨</h1>
                          <p className='level'>Level{currentUser?.level}</p>
                        </div>
                        <div>
                          <h1>이번달 발걸음</h1>
                          <p>{monthlyAvg ? getRoutineDays(monthlyAvg.dailyProgress) : 0}일</p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* 로그인하지 않은 경우 */}
                    <div className='preLogin'>
                      <img src="/img/main/lock.png" alt="Lock Icon" />
                      <p>아직 거북이가<br />태어나지 않았어요!</p>
                      <a href="/login">로그인 바로가기</a>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sc04">
        <div className="inner">
          <div className='txt'>
            <h3>우리는 “빨리 늙지 않는 삶 을<br />목표로 하지 않습니다.</h3>
            <p>
              우리는 “천천히, 건강하게 늙는 삶”을 선택합니다.<br />
              오늘의 작은 습관이 내일의 건강을 만듭니다.
            </p>
          </div>
        </div>
      </section>
      <section className="sc02">
        <div className="inner">
          {/* <h3>슬로우 모드에서<br /> 함께 할 수 있어요.</h3> */}
          <ul>
            <li>
              <span>1</span>
              <div className='txt'>
                <span>일상 루틴 추천 & 체크</span>
                <p>슬로우모드는 매일 당신에게 필요한<br />4가지 저속노화 루틴을 제안합니다.</p>
              </div>
              <div className='img'>
                <img src="/img/main/ico1.png" alt="" />
              </div>
            </li>
            <li>
              <span>2</span>
              <div className='txt'>
                <span>고속노화 습관 신고</span>
                <p>흡연·과식·수면 부족 등 고속노화 습관을 신고하면 즉시 건강 점수에 반영</p>
              </div>
              <div className='img'>
                <img src="/img/main/ico2.png" alt="" />
              </div>
            </li>
            <li>
              <span>3</span>
              <div className='txt'>
                <span>데일리 건강 점수</span>
                <p>오늘의 루틴 실천과 고속노화 행동을 종합해
                  나만의 하루 건강 점수가 생성</p>
              </div>
              <div className='img'>
                <img src="/img/main/ico3.png" alt="" />
              </div>
            </li>
            <li>
              <span>4</span>
              <div className='txt'>
                <span>월간 통계 & 캘린더</span>
                <p>한 달 동안 쌓인 기록은 색상으로 정리된 캘린더에 담겨
                  당신의 건강 흐름을 한눈에!</p>
              </div>
              <div className='img'>
                <img src="/img/main/ico4.png" alt="" />
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="sc03">
        <div className="inner">
          <h3>느린 삶의 아름다움을 경험하며, <br></br>저속노화 목표를 차근차근 달성해요.</h3>
          <a href="/register">지금 시작하기</a>
          <div className="img">
            <img src="/img/main/mockup.png" alt="" />
          </div>
          <div className="slider-container">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={40}
              slidesPerView={3}
              loop={true}
              centeredSlides={true}
              autoplay={{
                delay: 1000,
                disableOnInteraction: false,
              }}
              speed={800}
            >
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/alcohol.png" alt="슬라이드 1" />
                  <p>금주하기</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/smoking.png" alt="슬라이드 1" />
                  <p>금연하기</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/sugar.png" alt="슬라이드 1" />
                  <p>당 10g미만 섭취</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/veggie.png" alt="슬라이드 1" />
                  <p>야채 챙겨먹기</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/water.png" alt="슬라이드 1" />
                  <p>물 2L 이상</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/sleep.png" alt="슬라이드 1" />
                  <p>수면 10시간 이상</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/alcohol.png" alt="슬라이드 1" />
                  <p>금주하기</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/smoking.png" alt="슬라이드 1" />
                  <p>금연하기</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img src="/img/icons/sugar.png" alt="슬라이드 1" />
                  <p>당 10g미만 섭취</p>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;