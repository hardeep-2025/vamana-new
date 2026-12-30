import { useEffect, useRef, useState } from "react";
import { Card, Container, Spinner } from "react-bootstrap";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./BlogPage.css";
import "./SlideBlog.css";

const defaultImage = `${process.env.REACT_APP_API_URL}/assests/images/placeholder-image.webp`;

const SlideBlog = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const sliderWrap = useRef(null);

    // Stop keyboard focus from reaching hidden slides
    const fixFocus = () => {
        setTimeout(() => {
            sliderWrap.current?.querySelectorAll(".slick-slide").forEach((slide) => {
                const hidden = slide.getAttribute("aria-hidden") === "true";
                slide.querySelectorAll("a, button").forEach((el) => {
                    if (hidden) el.setAttribute("tabindex", "-1");
                    else el.removeAttribute("tabindex");
                });
            });
        }, 0);
    };

    useEffect(() => {
        axios
            .get(`${process.env.REACT_APP_API_URL}/api/blog-list.php`)
            .then((res) => setData(res.data.slice(0, 5)))
            .catch(() => console.log("Error"))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fixFocus();
    }, [data, loading]);

    const sliderSettings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 800,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        cssEase: "ease-in-out",
        afterChange: fixFocus,
        onReInit: fixFocus,
        responsive: [
            { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 1 } },
            { breakpoint: 576, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ],
    };

    return (
        <div className="blog_page_section padding-top">
            <Container>
                <h2 className="main_heading">Blogs</h2>

                {loading ? (
                    <div className="blog_spinner text-center">
                        <Spinner animation="border" role="status">
                            <span className="visually-hidden">Loading blogs</span>
                        </Spinner>
                    </div>
                ) : data.length > 0 ? (
                    <div className="blogs_slider" ref={sliderWrap}>
                        <Slider {...sliderSettings}>
                            {data.map((item) => (
                                <div className="blog_slider_item" key={item.id}>
                                    <Card className="blog_grid_card_item">
                                        <a href={`/blog/${item.url}`}>
                                            <Card.Img
                                                variant="top"
                                                loading="lazy"
                                                src={
                                                    item.image
                                                        ? `${process.env.REACT_APP_API_URL}/uploads/${item.image}`
                                                        : defaultImage
                                                }
                                                alt={item.image_alt || item.title}
                                            />
                                        </a>
                                        <Card.Body>
                                            <a href={`/blog/${item.url}`}>
                                                <Card.Title>{item.title}</Card.Title>
                                            </a>
                                            <Card.Text>{item.description}</Card.Text>
                                        </Card.Body>
                                    </Card>
                                </div>
                            ))}
                        </Slider>
                    </div>
                ) : (
                    <p className="paragraph text-center">No Blog Found.</p>
                )}
            </Container>
        </div>
    );
};

export default SlideBlog;