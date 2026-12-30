import { lazy, Suspense, useEffect, useState } from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { Col, Container, Row, Tab, Tabs } from "react-bootstrap";
import "./Gallery.css";
import flower from "./flower.png";

// Downloaded only when a visitor opens a photo
const GalleryLightbox = lazy(() => import("./GalleryLightbox"));

const GALLERY_PATH = `${process.env.REACT_APP_API_URL}/assests/images/new-gallery`;
const arvindamLogo = `${GALLERY_PATH}/arvindam_logo.webp`;

const exterior1 = `${GALLERY_PATH}/exterior1.webp`;
const exterior2 = `${GALLERY_PATH}/exterior2.webp`;
const exterior3 = `${GALLERY_PATH}/exterior3.webp`;
const exterior4 = `${GALLERY_PATH}/exterior4.webp`;
const exterior5 = `${GALLERY_PATH}/exterior5.webp`;
const exterior6 = `${GALLERY_PATH}/exterior6.webp`;
const exterior7 = `${GALLERY_PATH}/exterior7.webp`;

const interior1 = `${GALLERY_PATH}/interior1.webp`;
const interior2 = `${GALLERY_PATH}/interior2.webp`;
const interior3 = `${GALLERY_PATH}/interior3.webp`;
const interior4 = `${GALLERY_PATH}/interior4.webp`;
const interior5 = `${GALLERY_PATH}/interior5.webp`;
const interior6 = `${GALLERY_PATH}/interior6.webp`;
const interior7 = `${GALLERY_PATH}/interior7.webp`;

const exteriorImages = [
    {
        src: exterior1,
        title: "Vamana Arvindam Zirakpur exterior view showcasing modern architecture, premium design, and luxurious residential living",
        rows: 2,
        cols: 3,
    },
    {
        src: exterior4,
        title: "Luxury flats in Zirakpur at Vamana Arvindam featuring green garden, basketball ground, and swimming pool for premium lifestyle",
        rows: 2,
        cols: 2,
    },
    {
        src: exterior3,
        title: "Night view of 3BHK and 4BHK luxury apartments in Zirakpur at Vamana Arvindam featuring elegant lighting and modern architecture",
        rows: 4,
        cols: 3,
        logo: arvindamLogo,
    },
    {
        src: exterior2,
        title: "People walk in garden area of new residential projects in Zirakpur at Vamana Arvindam featuring lush greenery and modern living",
        rows: 1,
        cols: 3,
    },
    {
        src: exterior5,
        title: "3 BHK luxury flats in Zirakpur at Vamana Arvindam featuring modern architecture, spacious interiors, and premium lifestyle amenities",
        cols: 2,
    },
    {
        src: exterior7,
        title: "Exterior view of Vamana Arvindam Zirakpur showcasing modern architecture, landscaped surroundings, and premium residential design",
        rows: 3,
        cols: 5,
    },
    {
        src: exterior6,
        title: "Top view of Zirakpur flats 3BHK at Vamana Arvindam showing building exterior, landscaped grounds, and green plants",
        rows: 2,
        cols: 3,
    },
];

const interiorImages = [
    {
        src: interior1,
        title: "Luxury flats in Zirakpur living room with elegant sofa set, wall painting, and stunning mountain view from balcony",
        rows: 2,
        cols: 3,
    },
    {
        src: interior2,
        title: "Modern interior view of luxury flats for sale in Zirakpur featuring stylish living space and contemporary design",
        rows: 2,
        cols: 2,
    },
    {
        src: interior3,
        title: "Modern bedroom with elegant bed design in Zirakpur flats 3BHK at Vamana Arvindam offering luxury and comfort",
        rows: 4,
        cols: 3,
        logo: arvindamLogo,
    },
    {
        src: interior4,
        title: "Interior view of new residential projects in Zirakpur at Vamana Arvindam featuring modern design and premium furnishings",
        rows: 1,
        cols: 3,
    },
    {
        src: interior5,
        title: "Balcony view from Vamana Arvindam Group Zirakpur apartments showcasing scenic surroundings and modern lifestyle",
        cols: 2,
    },
    {
        src: interior7,
        title: "Interior view of 3 BHK luxury flats in Zirakpur at Vamana Arvindam featuring modern furnishings, spacious layout, and premium design",
        rows: 3,
        cols: 5,
    },
    {
        src: interior6,
        title: "People enjoying by the swimming pool at flats for sale in Zirakpur, Vamana Arvindam featuring leisure and luxury amenities",
        rows: 2,
        cols: 3,
    },
];

function srcset(image, size, rows = 1, cols = 1) {
    const url = `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`;
    return {
        src: url,
        srcSet: `${url}&dpr=2 2x`,
    };
}

function GalleryGrid({ images, rowHeight }) {
    const [index, setIndex] = useState(-1);

    return (
        <>
            <ImageList
                variant="quilted"
                cols={8}
                gap={10}
                rowHeight={rowHeight}
                className="gallery-images-list"
            >
                {images.map((item, i) => (
                    <ImageListItem
                        key={item.src}
                        cols={item.cols || 1}
                        rows={item.rows || 1}
                        className={`w-full relative effect-one effect overflow-hidden gallery-image gallery_${i}`}
                    >
                        <img
                            loading="lazy"
                            decoding="async"
                            {...srcset(item.src, 121, item.rows, item.cols)}
                            width={121 * (item.cols || 1)}
                            height={121 * (item.rows || 1)}
                            alt={item.title}
                            onClick={() => setIndex(i)}
                            className="object-cover cursor-pointer"
                        />
                        {item.logo && (
                            <img loading="lazy" src={item.logo} alt="Logo" className="gallery_logo_img" />
                        )}
                    </ImageListItem>
                ))}
            </ImageList>

            {index >= 0 && (
                <Suspense fallback={null}>
                    <GalleryLightbox
                        open
                        index={index}
                        slides={images}
                        close={() => setIndex(-1)}
                        controller={{ closeOnBackdropClick: true }}
                        styles={{
                            slide: { marginTop: "20px" },
                            toolbar: { background: "#00000054", width: "100%" },
                            icon: { color: "#fff" },
                        }}
                        counter={{ container: { style: { top: 0, bottom: "unset" } } }}
                    />
                </Suspense>
            )}
        </>
    );
}

const Gallery = () => {
    const [key, setKey] = useState("exterior");
    const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 992);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section className="gallery_section padding-top padding-bottom" id="gallery">
            <Container>
                <Row>
                    <Col>
                        <h2 className="main_heading !text-black flex gap-3 items-center !mb-9">
                            <img src={flower} alt="" loading="lazy" />
                            Gallery
                        </h2>

                        <Tabs
                            id="gallery_tabs"
                            activeKey={key}
                            onSelect={(k) => setKey(k)}
                            className="gallery_tabs"
                            mountOnEnter
                        >
                            <Tab eventKey="exterior" title="Exterior">
                                <GalleryGrid images={exteriorImages} rowHeight={isMobile ? 100 : 180} />
                            </Tab>
                            <Tab eventKey="interior" title="Interior">
                                <GalleryGrid images={interiorImages} rowHeight={200} />
                            </Tab>
                        </Tabs>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Gallery;